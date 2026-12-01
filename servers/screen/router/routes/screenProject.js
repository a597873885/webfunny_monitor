const { ScreenProjectController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 创建项目
    router.post('/createProject', ScreenProjectController.createProject)
    // 获取项目列表
    router.post('/getProjectList', ScreenProjectController.getProjectList)
    // 获取大屏项目数量信息（供应用中心总览调用）
    router.post('/getProjectCountForOverview', ScreenProjectController.getProjectCountForOverview)
    // 删除项目
    router.post('/deleteProject', ScreenProjectController.deleteProject)
    // 更新项目
    router.post('/updateProject', ScreenProjectController.updateProject)
}
