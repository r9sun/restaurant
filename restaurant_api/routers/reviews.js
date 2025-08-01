const Reviews = require('../models/reviews.js');
const FoodItem = require('../models/foodItem.js');
const router = require('express').Router();

router.get('/getReivewById/:foodId', async (req, res) => {
    try {
        const foodId = req.params.foodId;
        const review = await Reviews.findAll({
            where: {
                food_id: foodId,
            }
            //order:[
            //    ['review_date', 'ASC']
            //]
        });
        res.json( review );
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

router.post('/addReview', async (req, res) => {
    try {
        const result = await FoodItem.increment('number_of_reviews', {
            by: 1,
            where: {
                food_id: req.body.food_id
            }
        })
        const result2 = await FoodItem.increment('review_score', {
            by: req.body.review_score,
            where: {
                food_id: req.body.food_id
            }
        })

        const newReview = {user_id : req.body.user_id, user_name:  req.body.user_name, food_id : req.body.food_id, reviewScore : req.body.review_score, reviewText : req.body.review_text, review_date: new Date()};
        const areview = await Reviews.create(newReview);

        res.json({ areview });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
})


module.exports = router;