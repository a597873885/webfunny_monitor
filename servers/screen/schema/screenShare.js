const Sequelize = require('sequelize');

const ScreenShare = function(sequelize) {
  return sequelize.define('screen_share', {
    id: {
      type: Sequelize.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
      comment: '分享ID'
    },
    project_id: {
      type: Sequelize.STRING(100),
      allowNull: false,
      comment: '项目ID'
    },
    user_id: {
      type: Sequelize.STRING(100),
      allowNull: false,
      comment: '创建者ID'
    },
    token: {
      type: Sequelize.STRING(32),
      unique: true,
      allowNull: false,
      comment: '分享令牌'
    },
    password: {
      type: Sequelize.STRING(50),
      comment: '访问密码'
    },
    expire_at: {
      type: Sequelize.DATE,
      comment: '过期时间'
    },
    visit_count: {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      comment: '访问次数'
    },
    last_visit_at: {
      type: Sequelize.DATE,
      comment: '最后访问时间'
    }
  }, {
    tableName: 'screen_shares',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: false,
    comment: '大屏分享表',
    indexes: [
      { unique: true, fields: ['token'] },
      { fields: ['project_id'] },
      { fields: ['user_id'] },
      { fields: ['expire_at'] }
    ]
  });
};

//exports//
module.exports = ScreenShare
//exports//
