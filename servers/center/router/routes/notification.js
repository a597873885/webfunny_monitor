const { MessageController } = require("../../controllers/controllers.js")

module.exports = (router) => {
  // 获取通知列表（支持类型筛选、已读/未读筛选、分页）
  router.post("/notification/getList", MessageController.getNotificationList)
  // 获取总未读数
  router.post("/notification/getUnreadCount", MessageController.getUnreadCount)
  // 标记单条通知为已读
  router.post("/notification/readMessage", MessageController.readMessage)
  // 全部标记为已读
  router.post("/notification/readAll", MessageController.readAll)
  // 批量删除通知
  router.post("/notification/batchDelete", MessageController.batchDeleteNotifications)
  // 批量标记已读
  router.post("/notification/batchRead", MessageController.batchReadNotifications)
  // 查询按类型的消息（兼容旧接口）
  router.post("/notification/getMessageByType", MessageController.getMessageByType)
  // 内部接口：创建埋点告警通知消息（无需登录认证）
  router.post("/notification/createMessage", MessageController.createNotificationMessage)
  // 获取通知弹窗设置
  router.post("/notification/getSettings", MessageController.getNotificationSettings)
  // 保存通知弹窗设置
  router.post("/notification/updateSettings", MessageController.updateNotificationSettings)
}
