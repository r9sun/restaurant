const {Sequelize,sequelize} = require('../connection');

const Reviews = sequelize.define('reviews', {
    
    review_id : {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    user_name:{
        type: Sequelize.STRING,
        allowNull: false
    },
    food_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    reviewScore: {
        type: Sequelize.FLOAT,
        allowNull: false
    },
    reviewText: {
        type: Sequelize.STRING,
        allowNull: false
    },
    review_date: {
        type: Sequelize.DATE,
        allowNull: false
    }
});

module.exports = Reviews;