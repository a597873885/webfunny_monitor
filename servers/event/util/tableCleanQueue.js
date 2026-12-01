/**
 * 后台串行清理队列（TableCleanQueue）
 *
 * 用途：删除项目时批量 DROP 点位日志表等 ClickHouse 表。
 * 删除接口只负责把表清单交给队列后立即返回，由队列在后台限流串行执行，
 * 避免一次性并发 DROP 大量表打满连接池、挤兑在线查询
 * （deleteProject 连续调用后列表接口变慢的根因之一）。
 */
const { CommonModel } = require('../modules/models.js')
const log = require('../../../config/log')

class TableCleanQueue {
    constructor() {
        this.queue = []             // 待处理任务：{ tableNames: string[], taskId: string }
        this.isProcessing = false   // 是否正在处理
        this.dropConcurrency = 2    // 每批并发 DROP 的表数量
        this.retryTimes = 1         // 失败重试次数
        this.batchIntervalMs = 200  // 批次之间间隔，给在线查询留出连接余量
    }

    /**
     * 加入清理任务（表清单，重复表名自动去重）
     * @param {string[]} tableNames 需要 DROP 的表名列表
     */
    push(tableNames) {
        if (!tableNames || !tableNames.length) return
        const uniqueTableNames = [...new Set(tableNames)]
        const taskId = Date.now() + '-' + Math.random().toString(36).slice(2, 8)
        this.queue.push({ tableNames: uniqueTableNames, taskId })
        this._process()
    }

    /** 待处理任务数（供观测） */
    get size() {
        return this.queue.length
    }

    async _process() {
        if (this.isProcessing) return
        this.isProcessing = true
        try {
            while (this.queue.length > 0) {
                const { tableNames, taskId } = this.queue.shift()
                log.printInfo(`[TableCleanQueue] 开始清理任务 ${taskId}，共 ${tableNames.length} 张表`)
                for (let i = 0; i < tableNames.length; i += this.dropConcurrency) {
                    const batch = tableNames.slice(i, i + this.dropConcurrency)
                    await Promise.all(batch.map(tableName => this._dropWithRetry(tableName)))
                    if (i + this.dropConcurrency < tableNames.length) {
                        await this._sleep(this.batchIntervalMs)
                    }
                }
                log.printInfo(`[TableCleanQueue] 清理任务 ${taskId} 完成`)
            }
        } finally {
            this.isProcessing = false
        }
    }

    async _dropWithRetry(tableName) {
        for (let attempt = 0; attempt <= this.retryTimes; attempt++) {
            try {
                await CommonModel.deleteTableByName(tableName)
                log.printInfo('[TableCleanQueue] 成功删除表: ' + tableName)
                return
            } catch (error) {
                console.error(`[TableCleanQueue] 删除表失败: ${tableName}（第 ${attempt + 1} 次尝试）`, error.message)
            }
        }
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }
}

module.exports = new TableCleanQueue()
