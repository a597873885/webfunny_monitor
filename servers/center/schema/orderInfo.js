//delete//
const moment = require('moment');
//delete//
const OrderInfo = function (sequelize, DataTypes) {
  return sequelize.define('OrderInfo', {
    // ID 主键
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    // 公司ID
    companyId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'companyId'
    },
    // userId
    userId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'userId'
    },
    // 订单ID（远程后端的订单id）
    orderId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'orderId'
    },
    // 产品类型：(120个人订阅版，121企业订阅版)
    productType: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'productType'
    },
    // 产品详细类型：1-前端监控，2-埋点系统，6-APM后端监控
    productDetailType: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'productDetailType'
    },
    // 流量上限（每天）
    maxFlowCount: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'maxFlowCount'
    },
    // 项目个数
    projectCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'projectCount'
    },
    // 用户席位
    userSeats: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'userSeats'
    },
    // 点位数量
    pointCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'pointCount'
    },
    // 卡片数量（埋点系统）
    cardCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'cardCount'
    },
    // 大屏数量（可视化大屏，每个空间下的大屏个数）
    screenCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'screenCount'
    },
    // 大模型调用次数（智能版）
    aiCallCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'aiCallCount'
    },
    // 大屏搭建服务次数（可视化大屏智能版）
    screenBuildCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'screenBuildCount'
    },
    // 是否支持嵌入第三方（0否，1是；可视化大屏）
    embedThirdParty: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'embedThirdParty'
    },
    // 模板权限（可视化大屏：初级/高级）
    templatePermission: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'templatePermission'
    },
    // 物料权限（可视化大屏：初级/高级）
    materialPermission: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'materialPermission'
    },
    // 是否支持数据导出功能(true/false)
    enableDataExport: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'enableDataExport'
    },
    // 保存周期天数(30/90/180)
    saveDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'saveDays'
    },
    // 联系电话
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'phone'
    },
    // email
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'email'
    },
    // 价格
    price: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'price'
    },
    // 年限
    year: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'year'
    },

    // 是否支付了 0未支付，1支付
    isPay: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'isPay'
    },
    // 是否开票了 0未开票 1开票
    invoice: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'invoice'
    },
    // 支付时间
    payTime: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'payTime'
    },
    // 到期时间
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'endDate'
    },
    // 最新发票申请时间
    latestInvoiceTime: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'latestInvoiceTime'
    },
    // 创建时间
    createdAt: {
      type: DataTypes.DATE,
      get() {
        return moment(this.getDataValue('createdAt')).format('YYYY-MM-DD HH:mm:ss');
      }
    },
    // 更新时间
    updatedAt: {
      type: DataTypes.DATE,
      get() {
        return moment(this.getDataValue('updatedAt')).format('YYYY-MM-DD HH:mm:ss');
      }
    }
  }, {
    // 如果为 true 则表的名称和 model 相同，即 user
    // 为 false MySQL创建的表名称会是复数 users
    // 如果指定的表名称本就是复数形式则不变
    freezeTableName: true
  })

}
//exports//
module.exports = OrderInfo
//exports//