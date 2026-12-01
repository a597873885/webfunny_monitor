const { BuryPointProjectController } = require("../../controllers/controllers")

module.exports = (router) => {
/**
  * 点位项目接口
  */
router.post('/buryPointProject/create', BuryPointProjectController.create);
router.post('/buryPointProject/update', BuryPointProjectController.update);
router.post('/buryPointProject/delete', BuryPointProjectController.delete);
router.post('/buryPointProject/deleteProject', BuryPointProjectController.deleteProject);
router.post('/buryPointProject/tree', BuryPointProjectController.tree);
router.post('/buryPointProject/getProjectList', BuryPointProjectController.getProjectList);
router.post('/buryPointProject/projectSimpleListByWebmonitorIds', BuryPointProjectController.projectSimpleListByWebmonitorIds);
router.post('/buryPointProject/projectSimpleListByWebmonitorIdsWithPagination', BuryPointProjectController.projectSimpleListByWebmonitorIdsWithPagination);
router.post('/buryPointProject/addViewers', BuryPointProjectController.addViewers);
router.get('/buryPointProject/all', BuryPointProjectController.getAllList);
router.get('/buryPointProject/allProject', BuryPointProjectController.getAllProjectList);
router.post('/buryPointProject/getProjectTree', BuryPointProjectController.getProjectTree);
router.post('/buryPointProject/getGroupAndPage', BuryPointProjectController.getGroupAndPage);
router.post('/buryPointProject/sort', BuryPointProjectController.sort);
router.post('/buryPointProject/page/move', BuryPointProjectController.movePage);
router.post('/buryPointProject/copyPage', BuryPointProjectController.copyPage);
router.post('/buryPointProject/templateExport', BuryPointProjectController.exportTemplate);
router.post('/buryPointProject/existTemplate', BuryPointProjectController.existTemplate);
router.post('/buryPointProject/createWePointData', BuryPointProjectController.createWePointData);
router.post('/buryPointProject/saveNewProjectName', BuryPointProjectController.saveNewProjectName);
// 根据公司ID获取项目数量
router.post('/buryPointProject/getProjectCountByCompanyId', BuryPointProjectController.getProjectCountByCompanyId);
// 根据公司ID获取统计汇总数据（点位总数、点位字段总数、卡片总数、SDK发布总数）
router.post('/buryPointProject/getStatisticsByCompanyId', BuryPointProjectController.getStatisticsByCompanyId);

// 查询项目流量开启状态
router.post('/getFlowSwitch', BuryPointProjectController.getFlowSwitch)
// 开启服务器流量插入
router.post('/openFlowSwitch', BuryPointProjectController.openFlowSwitch)
// 关闭服务器流量插入（关闭流量，却不会关闭上报，上报也需要消耗流量的钱，需要优化成探针侧关闭上报）
router.post('/closeFlowSwitch', BuryPointProjectController.closeFlowSwitch)

// 设置日志保存时间
router.post('/buryPointProject/resetSaveDays', BuryPointProjectController.resetSaveDays);
router.get('/buryPointProject/base64', BuryPointProjectController.base64JiaMi);
// 初始化旧项目的用户表和预置用户属性
  router.post('/buryPointProject/initOldProjectUserTable', BuryPointProjectController.initOldProjectUserTable);
  // 批量初始化所有旧项目的用户表和预置用户属性
  router.post('/buryPointProject/initAllOldProjectsUserTable', BuryPointProjectController.initAllOldProjectsUserTable);
   // 查询批量初始化任务进度
  router.get('/buryPointProject/getInitAllOldProjectsStatus', BuryPointProjectController.getInitAllOldProjectsStatus);
  // 更新项目的计算ID（同时更新项目表和卡片表）
  router.post('/buryPointProject/updateProject', BuryPointProjectController.updateProject);

}
