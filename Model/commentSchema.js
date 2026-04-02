const { DataTypes } = require('sequelize');
const sequelize = require('../Util/db');
 
const Comment = sequelize.define('Comments', {
  comment: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});
 
module.exports = Comment;