const { DataTypes } = require('sequelize');
const sequelize = require('../Util/db');
 
const Post = sequelize.define('Posts', {
  photoLink: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
});
 
module.exports = Post;