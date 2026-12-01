/**
 * 移动端性能监控路由
 */

const { MobilePerformanceLogController } = require("../../controllers/controllers.js")

module.exports = (router) => {
  // ===== 性能总览 =====
  router.post('/getMobilePerformanceOverview', MobilePerformanceLogController.getPerformanceOverview)
  router.post('/getMobilePlatformDistribution', MobilePerformanceLogController.getPlatformDistribution)
  router.post('/getPlatformDistribution', MobilePerformanceLogController.getPlatformDistribution)
  
  // ===== 启动性能 =====
  router.post('/getStartupOverview', MobilePerformanceLogController.getStartupOverview)
  router.post('/getStartupTrend', MobilePerformanceLogController.getStartupTrend)
  router.post('/getStartupByVersion', MobilePerformanceLogController.getStartupByVersion)
  router.post('/getStartupByDevice', MobilePerformanceLogController.getStartupByDevice)
  
  // ===== 页面性能 =====
  router.post('/getMobilePageLoadOverview', MobilePerformanceLogController.getPageLoadOverview)
  router.post('/getMobilePageLoadRank', MobilePerformanceLogController.getPageLoadRank)
  
  // ===== 流畅度 =====
  router.post('/getSmoothnessOverview', MobilePerformanceLogController.getSmoothnessOverview)
  router.post('/getJankPageRank', MobilePerformanceLogController.getJankPageRank)
  
  // ===== 内存 =====
  router.post('/getMemoryOverview', MobilePerformanceLogController.getMemoryOverview)
  router.post('/getPageMemoryRank', MobilePerformanceLogController.getPageMemoryRank)
}

