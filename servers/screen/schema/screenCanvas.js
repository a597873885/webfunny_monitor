//delete//
const moment = require('moment');
//delete//

const ScreenCanvas = function (sequelize, DataTypes) {
  return sequelize.define('ScreenCanvas', {
    // ID 主键 (UUID)
    id: {
      type: DataTypes.STRING(36),
      primaryKey: true,
      allowNull: false
    },
    // 公司ID
    companyId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'companyId'
    },
    // 项目ID
    projectId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'projectId'
    },
    // 分组ID (UUID)，可为空
    groupId: {
      type: DataTypes.STRING(36),
      allowNull: true,
      field: 'groupId'
    },
    // 大屏名称
    canvasName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'canvasName'
    },
    // 发布ID (UUID)，用于公开访问
    publishId: {
      type: DataTypes.STRING(36),
      allowNull: true,
      unique: true,
      field: 'publishId'
    },
    // 大屏描述
    canvasDesc: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'canvasDesc'
    },
    // 画布配置JSON
    canvasConfig: {
      type: DataTypes.TEXT('medium'),
      allowNull: false,
      field: 'canvasConfig'
    },
    // 状态: 0=草稿 1=已发布
    state: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: 'state'
    },
    // 预览图（base64）
    previewImage: {
      type: DataTypes.TEXT('long'),  // 使用 LONGTEXT 存储 base64 图片
      allowNull: true,
      field: 'previewImage'
    },
    // 创建人ID
    createUserId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'createUserId'
    },
    // 更新人ID
    updateUserId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'updateUserId'
    },
    // 是否删除: 0=否 1=是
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
    tableName: 'screen_canvas',
    indexes: [
      { fields: ['companyId', 'projectId'] },
      { fields: ['groupId'] },
      { fields: ['state', 'createTime'] },
      { fields: ['publishId'], unique: true }
    ]
  })
}

//exports//
module.exports = ScreenCanvas
//exports//

