const Users = require("../models/users");
const router = require("express").Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/sign-up', async (req, res) => {

    const username = req.body.username;
    const password = await bcrypt.hash(req.body.password, 10);

    console.log(username, password);
    try {
        const [data] = await Users.create({ user_name: username, user_hashed_password: password });
        res.json(data);
    } catch (error) {
        res.json(error);
    }
});

router.post('/sign-in', async (req, res) => {
    let { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }

    try {
        const [data] = await Users.findAll({
            where: {
                user_name: username
            }
        });

        if (data) {
            const isPasswordValid = await bcrypt.compare(password, data.dataValues.user_hashed_password);
            if (isPasswordValid) {
                const token = await jwt.sign({ user_id: data.dataValues.user_id }, 'capstoneProjectKey');
                return res.status(200).json({ 'token': token, user_id: data.dataValues.user_id, user_name: data.dataValues.user_name, role_level: data.dataValues.role_level });
            } else {
                res.status(401).json({ error: 'Invalid password.' });
            }
        } else {
            res.status(404).json({ error: 'User not found.' });
        }

    } catch (error) {
        console.error(error);
    }
})




module.exports = router;