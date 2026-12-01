//delete//
const moment = require('moment');
//delete//

const ScreenProject = function (sequelize, DataTypes) {
  return sequelize.define('ScreenProject', {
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
    // 项目Id
    projectId: {
      type:DataTypes.STRING(100),
      allowNull: false,
      field: 'projectId'
    },
    // 项目名称
    projectName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'projectName'
    },
    // 环境标识: dev/sit/stag/pro
    projectEnv: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'pro',
      field: 'projectEnv'
    },
    // 项目描述
    projectDesc: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'projectDesc'
    },
    // 项目封面图URL
    coverImage: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'coverImage'
    },
    // 状态: 0=草稿 1=已发布 2=已归档
    state: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: 'state'
    },
    // 创建人id
    createUserId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'createUserId'
    },
    // 更新人id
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
    tableName: 'screen_project',
    indexes: [
      { fields: ['companyId'] },
      { fields: ['state', 'createTime'] },
      { fields: ['createUserId'] }
    ]
  })
}

//exports//
module.exports = ScreenProject
//exports//

