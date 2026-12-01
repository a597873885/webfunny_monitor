const { ScreenCanvasController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建大屏
    router.post('/createCanvas', ScreenCanvasController.createCanvas)
    // 获取大屏列表
    router.post('/getCanvasList', ScreenCanvasController.getCanvasList)
    // 记录打开大屏（最近使用）
    router.post('/recordCanvasOpen', ScreenCanvasController.recordCanvasOpen)
    // 获取当前用户最近使用的大屏
    router.post('/getRecentUsedCanvas', ScreenCanvasController.getRecentUsedCanvas)
    // 获取大屏详情（通过 id）
    router.post('/getCanvasDetail', ScreenCanvasController.getCanvasDetail)
    // 获取大屏详情（通过 publishId，用于发布页面）
    router.post('/getCanvasByPublishId', ScreenCanvasController.getCanvasByPublishId)
    // 删除大屏
    router.post('/deleteCanvas', ScreenCanvasController.deleteCanvas)
    // 更新大屏
    router.post('/updateCanvas', ScreenCanvasController.updateCanvas)
}
