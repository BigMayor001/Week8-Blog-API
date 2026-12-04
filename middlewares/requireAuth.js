const jwt = require('jsonwebtoken');
const User = require('../models/user.model');


const requireAuth = async (req, res, next) => {

    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer')) {
    return res.status(401).json({error: 'Access Denied - no token'});
    }

    const token = authHeader.replace('Bearer', '').trim();

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password")

        if(!user) return res.status(401).json({message: 'User not found'})
        req.user = user;
        next()
    } catch (err) { return res.status(401).json ({error: 'Invalid or Expired Token'});
    }
};

module.exports = requireAuth;