const { DataTypes } = require("../node_clickhouse/consts")
const moment = require('moment')
const Columns = {
  tableName: 'BuryPointAlarmMessage',
  structure: {
    // ID 主键
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'id',
      defaultValue: DataTypes.UUIDV4
    },
    // 项目id
    projectId: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'projectId'
    },
    // 页面ID
    pageId: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'pageId'
    },
    // 告警id
    alarmId: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'alarmId'
    },
    // 规则索引（对应 groupAlarmRules 数组下标；存量数据无此列默认 0，保持单规则口径）
    ruleIndex: {
      type: DataTypes.INT(8),
      allowNull: true,
      field: 'ruleIndex',
      defaultValue: 0
    },
    // 警告名称
    alarmName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'alarmName'
    },
    // 警告内容
    message: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'message'
    },
    // 警告级别 normal 一般，urgent 紧急，critical 严重
    urgency: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'urgency'
    },
    // 通知人
    notifyUsers: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'notifyUsers'
    },
    // ===== 新增字段（告警管理重构） =====
    // 触发时指标值（最近告警值）
    triggerValue: {
      type: DataTypes.FLOAT(64),
      allowNull: true,
      field: 'triggerValue'
    },
    // 变化率（如 20.7 表示 ↑20.7%，-20.7 表示 ↓20.7%）
    changeRate: {
      type: DataTypes.FLOAT(64),
      allowNull: true,
      field: 'changeRate'
    },
    // 告警时段开始
    triggerTimeStart: {
      type: DataTypes.DATE_TIME,
      allowNull: true,
      field: 'triggerTimeStart'
    },
    // 告警时段结束
    triggerTimeEnd: {
      type: DataTypes.DATE_TIME,
      allowNull: true,
      field: 'triggerTimeEnd'
    },
    // 使用的通知模板ID
    templateId: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'templateId'
    },
    // 是否为阈值触发的异常消息：1=异常（发了通知），0=正常检测记录（未达阈值，仅留痕不发通知）；存量数据全部是触发消息，默认 1 保持统计口径
    triggered: {
      type: DataTypes.INT(8),
      allowNull: true,
      field: 'triggered',
      defaultValue: 1
    },
    // 创建时间
    createdAt: {
      type: DataTypes.DATE_TIME,
      field: "createdAt",
      get() {
        return moment().format('YYYY-MM-DD HH:mm:ss');
      }
    },
    // 更新时间
    updatedAt: {
      type: DataTypes.DATE_TIME,
      field: "updatedAt",
      get() {
        return moment().format('YYYY-MM-DD HH:mm:ss');
      }
    }
  },
  // 创建索引
  index: {
    // 如果为 true 则表的名称和 model 相同，即 user
    // 为 false MySQL创建的表名称会是复数 users
    // 如果指定的表名称本就是复数形式则不变
    freezeTableName: true
  },
  engine: "ENGINE MergeTree()",
  // 创建索引Sql
  indexSql: "",
  // 数据模型
  dataModel: "",
  // 指定分区Key
  partition: "",
  // 排序规则
  orderBy: "ORDER BY (createdAt)",
  // 设置表属性
  properties: ""
}
const DefineTable = function (sequelize) {
  return sequelize.define(Columns.tableName, Columns.structure, Columns.index)
}

module.exports = {
  Columns,
  DefineTable
}