

const express = require("express");

const { 
    postArticle,
    getAllArticle,
    getArticleById,
    updateArticleById,
    deleteArticleById,
    searchArticles
} = require('../controllers/article.controller.js');

// create article
const router = express.Router()

router.get('/search', searchArticles);

router.post('/', postArticle);

router.get('/', getAllArticle);

router.get('/:id', getArticleById);

router.put('/:id', updateArticleById);

router.delete('/:id', deleteArticleById);

module.exports = router;