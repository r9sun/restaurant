const express = require('express');
const app = express();
const { sequelize, Sequelize } = require('./connection');
const cors = require('cors');
app.use(cors());
app.use(express.json());

const Users = require('./models/users');
const FoodItem = require('./models/foodItem');
const Reviews = require('./models/reviews');

const users_router = require('./routers/users');
const foodItem_router = require('./routers/foodItem');
const reviews_router = require('./routers/reviews');

app.use('/users', users_router);
app.use('/foodItem', foodItem_router);
app.use('/review', reviews_router);

Users.hasMany(Reviews, {foreignKey: 'user_id', sourceKey: 'user_id'});
FoodItem.hasMany(Reviews, {foreignKey: 'food_id', sourceKey: 'food_id'});
Reviews.belongsTo(Users, {foreignKey: 'user_id', sourceKey: 'user_id'});
Reviews.belongsTo(FoodItem, {foreignKey: 'food_id', sourceKey: 'food_id'});

sequelize.sync().then((res) => {
    console.log('Database synced');
}).catch(err => {
    console.error('Unable to connect to the database:', err);
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});