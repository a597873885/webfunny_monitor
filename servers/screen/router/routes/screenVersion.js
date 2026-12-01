const { ScreenVersionController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建版本（快照当前已保存的大屏配置）
    router.post('/createVersion', ScreenVersionController.createVersion)
    // 获取版本列表
    router.post('/getVersionList', ScreenVersionController.getVersionList)
    // 获取版本详情（含快照）
    router.post('/getVersionDetail', ScreenVersionController.getVersionDetail)
    // 回滚到指定版本
    router.post('/rollbackVersion', ScreenVersionController.rollbackVersion)
    // 删除版本
    router.post('/deleteVersion', ScreenVersionController.deleteVersion)
}
