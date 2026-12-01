/**
 * 移动端错误监控路由
 */

const { MobileErrorLogController } = require("../../controllers/controllers.js")

module.exports = (router) => {
  // ===== 崩溃分析 =====
  router.post('/getCrashOverview', MobileErrorLogController.getCrashOverview)
  router.post('/getCrashTrend', MobileErrorLogController.getCrashTrend)
  router.post('/getTopCrashes', MobileErrorLogController.getTopCrashes)
  router.post('/getCrashByVersion', MobileErrorLogController.getCrashByVersion)
  router.post('/getCrashByDevice', MobileErrorLogController.getCrashByDevice)
  router.post('/getCrashDetail', MobileErrorLogController.getCrashDetail)
  
  // ===== ANR 分析 =====
  router.post('/getAnrOverview', MobileErrorLogController.getAnrOverview)
  router.post('/getAnrTrend', MobileErrorLogController.getAnrTrend)
  router.post('/getTopAnrs', MobileErrorLogController.getTopAnrs)
  router.post('/getAnrByPage', MobileErrorLogController.getAnrByPage)
  router.post('/getAnrDetail', MobileErrorLogController.getAnrDetail)
  
  // ===== 稳定性概览 =====
  router.post('/getStabilityOverview', MobileErrorLogController.getStabilityOverview)
}

