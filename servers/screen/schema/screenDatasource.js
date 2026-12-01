//delete//
const moment = require('moment');
//delete//

const ScreenDatasource = function (sequelize, DataTypes) {
  return sequelize.define('ScreenDatasource', {
    // ID 主键
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true
    },
    // 公司ID
    companyId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'companyId'
    },
    // 数据源名称
    datasourceName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'datasourceName'
    },
    // 数据源类型
    datasourceType: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'datasourceType'
    },
    // 连接配置JSON
    datasourceConfig: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'datasourceConfig'
    },
    // 数据源描述
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'description'
    },
    // 状态: 0=禁用 1=启用
    state: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1,
      field: 'state'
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
    tableName: 'screen_datasource',
    indexes: [
      { fields: ['companyId'] },
      { fields: ['datasourceType'] }
    ]
  })
}

//exports//
module.exports = ScreenDatasource
//exports//
