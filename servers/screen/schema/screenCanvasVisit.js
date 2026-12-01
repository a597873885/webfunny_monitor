//delete//
const moment = require('moment');
//delete//

const ScreenCanvasVisit = function (sequelize, DataTypes) {
  return sequelize.define('ScreenCanvasVisit', {
    // ID 主键（自增）
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    // 大屏ID
    canvasId: {
      type: DataTypes.STRING(36),
      allowNull: false,
      field: 'canvasId'
    },
    // 用户ID（token 中的 userId）
    userId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'userId'
    },
    // 最近打开时间
    visitTime: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'visitTime',
      get() {
        return moment(this.getDataValue('visitTime')).format('YYYY-MM-DD HH:mm:ss');
      }
    }
  }, {
    freezeTableName: true,
    tableName: 'screen_canvas_visit',
    indexes: [
      // 同一用户重复打开同一大屏时更新记录，不新增
      { unique: true, fields: ['canvasId', 'userId'] },
      // 按用户查询最近使用
      { fields: ['userId', 'visitTime'] }
    ]
  })
}

//exports//
module.exports = ScreenCanvasVisit
//exports//
