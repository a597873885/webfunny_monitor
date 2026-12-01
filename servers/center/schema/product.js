//delete//
const moment = require('moment');
//delete//
const Product = function (sequelize, DataTypes) {
  return sequelize.define('Product', {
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
    // 订单ID
    orderId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'orderId'
    },
    // 产品类型：1 前端监控，2 埋点系统，6 Apm后端监控
    productType: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'productType'
    },
    // 已消耗流量
    usedFlowCount: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'usedFlowCount'
    },
    // 流量上限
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
    // 点位数量
    pointCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'pointCount'
    },
    // 用户席位
    userSeats: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'userSeats'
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
    // 是否支持数据导出功能(1/0)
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
    // 月份  2023-07
    month: {
      type: DataTypes.STRING(15),
      allowNull: true,
      field: 'month'
    },
    // 到期时间
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'endDate'
    },
    // 是否有效 0 无效， 1 有效
    isValid: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'isValid'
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
module.exports = Product
//exports//