'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        User.hasMany(models.Task, {foreignKey: 'userId'});
    }
  }
  User.init({
    name: DataTypes.STRING,
    email:{
      type : DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });

  User.beforeCreate(async (User, options) => {
    const salt = await bcrypt.genSalt(10);
    User.password = await bcrypt.hash(User.password, salt);
  })
  return User;
};