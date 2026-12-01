const { ScreenGroupController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建分组
    router.post('/createGroup', ScreenGroupController.createGroup)
    // 获取分组列表
    router.post('/getGroupList', ScreenGroupController.getGroupList)
    // 删除分组
    router.post('/deleteGroup', ScreenGroupController.deleteGroup)
    // 更新分组
    router.post('/updateGroup', ScreenGroupController.updateGroup)
}
