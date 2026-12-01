const ArticleRepository = require('./ArticleRepository');
const mapToEntity = require('../utils/mapToEntity');

class ArticleAdminRepository extends ArticleRepository {
  create = async (articleData) => {
    const article = await this.Article.create(articleData);
    return mapToEntity(article.toObject());
  };
}

module.exports = ArticleAdminRepository;
