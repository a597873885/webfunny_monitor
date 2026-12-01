const { ScreenDatasourceController, ScreenProxyController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建数据源
    router.post('/createDatasource', ScreenDatasourceController.createDatasource)
    // 获取数据源列表
    router.post('/getDatasourceList', ScreenDatasourceController.getDatasourceList)
    // 获取数据源详情
    router.post('/getDatasourceDetail', ScreenDatasourceController.getDatasourceDetail)
    // 更新数据源
    router.post('/updateDatasource', ScreenDatasourceController.updateDatasource)
    // 删除数据源
    router.post('/deleteDatasource', ScreenDatasourceController.deleteDatasource)
    // 测试数据源连通性
    router.post('/testDatasource', ScreenProxyController.testDatasource)
    // 代理转发第三方 API 请求（解决跨域）
    router.post('/proxyRequest', ScreenProxyController.proxyRequest)
}
