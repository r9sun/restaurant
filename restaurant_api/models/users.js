const {Sequelize,sequelize} = require('../connection');

const Users = sequelize.define('users', {

    user_id : {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    user_name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    user_hashed_password: {
        type: Sequelize.STRING(255),
        allowNull: false,

    },
    role_level: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 2
    }
});

module.exports = Users;