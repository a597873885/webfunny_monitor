//delete//
const moment = require('moment');
//delete//

const ScreenGroup = function (sequelize, DataTypes) {
  return sequelize.define('ScreenGroup', {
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
    // 分组名称
    groupName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'groupName'
    },
    // 分组描述
    groupDesc: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'groupDesc'
    },
    // 排序序号，越小越靠前
    sortOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'sortOrder'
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
    tableName: 'screen_group',
    indexes: [
      { fields: ['companyId', 'projectId'] },
      { fields: ['projectId', 'sortOrder'] }
    ]
  })
}

//exports//
module.exports = ScreenGroup
//exports//

