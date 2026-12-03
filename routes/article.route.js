const express = require("express");
const { 
    postArticle,
    getAllArticle,
    getArticleById,
    updateArticleById,
    deleteArticleById,
    searchArticles
} = require('../controllers/article.controller.js');
const {
    validateArticle,
    validateUpdateArticle, 
} = require('../validations/post.validation.js');
const requireAuth = require('../middlewares/requireAuth.js');
// create article
const router = express.Router();

router.get('/search', searchArticles);

router.post('/articles', requireAuth, validateArticle, postArticle);

router.get('/articles', requireAuth, getAllArticle);

router.get('/articles/:id', requireAuth,  getArticleById);

router.put('/articles/:id', validateUpdateArticle, requireAuth, updateArticleById);

router.delete('/articles/:id',  requireAuth, deleteArticleById);

module.exports = router;