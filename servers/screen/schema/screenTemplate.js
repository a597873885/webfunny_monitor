//delete//
const moment = require('moment');
//delete//

const ScreenTemplate = function (sequelize, DataTypes) {
  return sequelize.define('ScreenTemplate', {
    // ID 主键
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true
    },
    // 模板名称
    templateName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'templateName'
    },
    // 模板类型: 1=官方 2=自定义
    templateType: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1,
      field: 'templateType'
    },
    // 完整配置JSON
    templateConfig: {
      type: DataTypes.TEXT('medium'),
      allowNull: false,
      field: 'templateConfig'
    },
    // 模板封面图（base64）
    coverImage: {
      type: DataTypes.TEXT('long'),
      allowNull: true,
      field: 'coverImage'
    },
    // 模板分类
    category: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'category'
    },
    // 是否公开（公开后同公司成员可见）
    isPublic: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: 'isPublic'
    },
    // 所属公司ID（公开模板的公司级可见范围）
    companyId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'companyId'
    },
    // 大屏分辨率（画布宽x高，如 1920x1080）
    resolution: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'resolution'
    },
    // 使用次数
    useCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'useCount'
    },
    // 创建人ID
    createUserId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'createUserId'
    },
    // 创建人名称（优先昵称，无昵称时回退到登录邮箱）
    createUserName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'createUserName'
    },
    // 是否删除
    isDelete: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: 'isDelete'
    },
    // 创建时间
    createdAt: {
      type: DataTypes.DATE,
      field: 'createTime',
      get() {
        return moment(this.getDataValue('createdAt')).format('YYYY-MM-DD HH:mm:ss');
      }
    },
    // 更新时间
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updateTime',
      get() {
        return moment(this.getDataValue('updatedAt')).format('YYYY-MM-DD HH:mm:ss');
      }
    }
  }, {
    freezeTableName: true,
    tableName: 'screen_template',
    indexes: [
      { fields: ['templateType', 'isPublic'] },
      { fields: ['category'] },
      { fields: ['companyId', 'isPublic'] }
    ]
  })
}

//exports//
module.exports = ScreenTemplate
//exports//
