const Router = require('koa-router')
const Utils = require('../util/utils');
const { createRouter } = require("./routes");
const timerTask = require("./timer");
const { Common } = require("../controllers/controllers.js");


global.screenInfo = {
    ssoForFeiShu: {},
    purchaseCodeProjectCount: 3,
    registerEmailCode: {},
    registerEmailCodeCheckError: {},
    webMonitorIdList: [],
    userIdArray: [],
    tempDebugInfoArray: {},
    debugInfoArray: [],
    debugInfoTimer: {},
    debugTimer: null,
    debugInfo: {},
    debugClearLocalInfo: [], // 记录将要清理本地缓存的userId
    logServerStatus: true, // 日志服务状态
    cacheWebMonitorIdList: [], // 开启上报服务的项目列表
    waitCounts: 40,   // 日志等待上报的时间间隔，可以调整日志上报的密度（40代表8s上报一次）
    logCountInMinute: 0, // 每分钟的日志量
    logCountInMinuteList: [], // 每分钟日志量数组
    errorLogListForLast200: [],  // 存放最近200条报错日志
    purchaseCodeValid: false,
    purchaseCodeEndDate: "", // 激活码到期时间
    purchaseCodeType: "0", // 激活码产品类型
    purchaseCodeCardCount: 3, // 激活码允许的大屏项目数量
    machineCodeInfo: {}, // 机器码信息
    warningMessageList: [],
    loginValidateCode: "",
    projectConfigs: {}, // 携带每个项目的配置信息
    alarmInfoList: {}, // 警报信息暂存
    logInfoQueue: {}, // 存放日志队列的对象
}
global.tableTimeStamp = new Date().Format("yyyyMMdd")
global.web_monitor_version = "1.0.0"
global.BUILD_ENV = process.argv[3]

const router = new Router({
    prefix: '/wfScreen'
})

const handleResult = () => {
    createRouter(router)
    timerTask()
}

// 启动时先检查激活码，无论是否有效都正常启动服务（无效时创建编辑类接口会被拦截）
Common.checkPurchase(() => {
    handleResult()
}, () => {
    handleResult()
})

module.exports = router
