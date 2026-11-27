
const Joi = require("joi");

const ArticleModel = require("../models/article.model.js");

const postArticle = async (req, res, next) => {
    const articleSchema = Joi.object({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
        author: Joi.string().optional(),
    }); 
    const { error, value } = articleSchema.validate(req.body);
    if(error){
        return res.status(400).json({
        message : 'Please provide article title and content',
        error: error.message  
    });
}
   try {
    const { title, content, author} = value;
    const newArticle = new ArticleModel({
        title,
        content,
        author: author || "Guest"
    });
        await newArticle.save();
        return res.status(201).json({
            message: 'Article created successfully',
            data: newArticle,
        });
    } catch (error) {
        next(error);
    }

};

const searchArticles = async (req, res , next) => {
    try{
        const q = req.query.q;
        if (!q) {
      return res.status(400).json({
        message: 'Please provide a search keyword'

        });

        } 
        const article = await  ArticleModel.find({
         $or: [
              { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } }

         ]
        });  
        return res.status(200).json({
            message : 'Search result for "${q}"',
            count : article.length,
            data : article
        });
} catch (error) {
    next (error);
}

};

   const getAllArticle = async (req, res, next) => {
    try {
        const { limit = 10, page = 1 } = req.query;
        const skip = (page - 1) * limit;

        const article = await ArticleModel.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        return res.status(200).json({
            message: 'Article retrieved successfully',
            data: articles
        });

    } catch (error) {
        console.error('Error retrieving articles:', error);
        next(error);
    }
};

    const getArticleById = async (req, res, next) => {
    try {
         const article = await ArticleModel.findById(req.params.id);
         
        if (!article) {
            return res.status(404).json({
                message: 'Article not found',
            });
        }
           return res.status(200).json({
               message: 'Article retrieved successfully',
               data: article
        });
    } catch (error) {
        console.error('Error retrieving article:', error);
        next(error);
    }  
    
    };
 
    const updateArticleById = async (req, res, next) => {

         const articleSchema = Joi.object({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
        author: Joi.string().optional().optional('Guest'),
    });
     const { error, value } = articleSchema.validate(req.body);

     if(error){
        return res.status(400).json({
            message: 'Please provide article title and content', 
        });  
    }

    try {
        const updatedArticle = await ArticleModel.findByIdAndUpdate(req.params.id,
            value,
             { new: true, runValidators: true }
        
    );
         if (!updatedArticle) {
            return res.status(404).json({
                message: 'Article not found',
                data: updatedArticle,
            });
        }

        return res.status(200).json({
            message: 'Article updated successfully',
            data:updatedArticle  
        });
     
    } 
    catch (error) {
        next(error);
    }

    };

    const deleteArticleById = async (req, res, next) => {
    try {
        const article = await ArticleModel.findByIdAndDelete(req.params.id);

        if (!article) {
            return res.status(404).json({
                message: 'Article not found',
            });
        }

        return res.status(200).json({
            message: 'Article deleted successfully',
            data: article
        });

    } catch (error) {
        console.error('Error deleting article:', error);
        next(error);
    }
};

// Export the controller functions
module.exports = {
    postArticle,
    getAllArticle,
    getArticleById,
    updateArticleById,
    deleteArticleById,
    searchArticles
};
    
