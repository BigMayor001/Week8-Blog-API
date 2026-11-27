const errorhandler = (err, req, res, next) => {
    console.log("REAL ERROR:", err.message);
    console.log(err.stack);
    return res.status(500).json({
        message: err.mesage,
    stack: err.stack
});

};

module.exports = errorhandler;