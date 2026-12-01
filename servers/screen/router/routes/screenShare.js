const { ScreenShareController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建分享
    router.post('/createShare', ScreenShareController.createShare)
    // 获取分享列表
    router.post('/getShareList', ScreenShareController.getShareList)
    // 更新分享
    router.post('/updateShare', ScreenShareController.updateShare)
    // 删除分享
    router.post('/deleteShare', ScreenShareController.deleteShare)
    // 通过 token 访问分享（公开接口）
    router.post('/getShareByToken', ScreenShareController.getShareByToken)
    // 验证分享密码（公开接口）
    router.post('/verifySharePassword', ScreenShareController.verifySharePassword)
}
