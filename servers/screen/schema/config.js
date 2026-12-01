//delete//
const moment = require('moment');
//delete//

const Config = function (sequelize, DataTypes) {
  return sequelize.define('Config', {
    // ID 主键 (UUID)
    id: {
      type: DataTypes.STRING(36),
      primaryKey: true,
      allowNull: false
    },
    // 配置名称
    configName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'configName'
    },
    // 配置的值
    configValue: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'configValue'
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
    tableName: 'screen_config',
    indexes: [
      { fields: ['configName'] }
    ]
  })
}

//exports//
module.exports = Config
//exports//
