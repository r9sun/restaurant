const {Sequelize,sequelize} = require('../connection');

const FoodItem = sequelize.define('foodItem', {
    food_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    food_type: {
        type: Sequelize.STRING,
        allowNull: false
    },
    food_name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    food_price: {
        type: Sequelize.FLOAT,
        allowNull: false
    },
    review_score: {
        type: Sequelize.FLOAT,
        defaultValue: 0
    },
    number_of_reviews: {
        type: Sequelize.INTEGER,
        defaultValue: 0
    },
    times_ordered: {
        type: Sequelize.INTEGER,
        defaultValue: 0
    },
    img_url: {
        type: Sequelize.STRING
    }

});

module.exports = FoodItem;