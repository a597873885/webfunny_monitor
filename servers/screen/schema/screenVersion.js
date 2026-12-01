//delete//
const moment = require('moment');
//delete//

const ScreenVersion = function (sequelize, DataTypes) {
  return sequelize.define('ScreenVersion', {
    // ID 主键
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true
    },
    // 大屏ID
    canvasId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'canvasId'
    },
    // 版本号
    versionNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'versionNumber'
    },
    // 完整快照JSON
    canvasSnapshot: {
      type: DataTypes.TEXT('medium'),
      allowNull: false,
      field: 'canvasSnapshot'
    },
    // 版本说明
    remark: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'remark'
    },
    // 创建人ID
    createUserId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'createUserId'
    },
    // 创建时间
    createdAt: {
      type: DataTypes.DATE,
      field: 'createTime',
      get() {
        return moment(this.getDataValue('createdAt')).format('YYYY-MM-DD HH:mm:ss');
      }
    }
  }, {
    freezeTableName: true,
    tableName: 'screen_version',
    timestamps: false,
    createdAt: 'createTime',
    indexes: [
      { unique: true, fields: ['canvasId', 'versionNumber'] },
      { fields: ['canvasId', 'createTime'] }
    ]
  })
}

//exports//
module.exports = ScreenVersion
//exports//
