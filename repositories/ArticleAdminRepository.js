const ArticleRepository = require('./ArticleRepository');
const mapToEntity = require('../utils/mapToEntity');

class ArticleAdminRepository extends ArticleRepository {
  create = async (articleData) => {
    const article = await this.Article.create(articleData);
    return mapToEntity(article.toObject());
  };

  findByPk = async (id) => {
    const article = await this.Article.findById(id).lean();
    return mapToEntity(article);
  };

  updateByPk = async (id, articleData) => {
    const article = await this.Article.findByIdAndUpdate(id, articleData, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();

    return mapToEntity(article);
  };

  deleteByPk = async (id) => {
    const article = await this.Article.findByIdAndDelete(id);
    return article ? 1 : 0;
  };
}

module.exports = ArticleAdminRepository;
