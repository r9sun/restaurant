const FoodItem = require('../models/foodItem');
const router = require('express').Router();

router.get('/getTotalNumberOfFoodItems', async (req, res) => {
    try {
        const item = req.params.item;
        const count = await FoodItem.count({
        }
        );
        res.json({ count });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

router.get('/getAllFoodItems', async (req, res) => {
    try {
        const foodItems = await FoodItem.findAll();
        res.json({ foodItems });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
})

router.get('/getAllFoodItemsWithPage/:pageSize/:pageNumber', async (req, res) => {
    try {
        const { pageSize, pageNumber } = req.params;

        const foodItems = await FoodItem.findAndCountAll(
                  {
        limit: parseInt(pageSize),
        offset: (pageNumber - 1) * parseInt(pageSize)
      }
        );
        res.json({ foodItems });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
})



router.get('/getFoodItemById/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const foodItem = await FoodItem.findByPk(id);
        res.json({ foodItem });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

router.post('/addFoodItem', async (req, res) => {
 try {
    console.log(req.body);
     const foodItem = await FoodItem.create(req.body);
     res.json({ foodItem });
 } catch (error) {
     console.error(error);
     res.status(500).json({ error: 'Internal Server Error' });
 }   
})

router.put('/updateFoodItem/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const foodItem = await FoodItem.update(req.body, {
            where: {
                food_id: id
            }
        });
        res.json({ foodItem });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})





module.exports = router;