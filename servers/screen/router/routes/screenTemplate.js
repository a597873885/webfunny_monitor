const { ScreenTemplateController } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 获取模板列表（官方公开 + 当前用户自定义）
    router.post('/getTemplateList', ScreenTemplateController.getTemplateList)
    // 获取模板详情（含完整配置）
    router.post('/getTemplateDetail', ScreenTemplateController.getTemplateDetail)
    // 将当前大屏另存为自定义模板
    router.post('/saveAsTemplate', ScreenTemplateController.saveAsTemplate)
    // 批量保存模板（导入 JSON 文件）
    router.post('/batchSaveAsTemplate', ScreenTemplateController.batchSaveAsTemplate)
    // 删除模板
    router.post('/deleteTemplate', ScreenTemplateController.deleteTemplate)
    // 更新模板（编辑 JSON 配置）
    router.post('/updateTemplate', ScreenTemplateController.updateTemplate)
    // 使用模板（使用次数 +1）
    router.post('/useTemplate', ScreenTemplateController.useTemplate)
}
