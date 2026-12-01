const mapToEntity = require('../utils/mapToEntity');

class ArticleRepository {
  constructor(ArticleModel, AuthorModel, TagModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
    this.Tag = TagModel;
  }

  findAll = async () => {
    const articles = await this.Article.find().lean();
    return articles.map(mapToEntity);
  };

  findBySlug = async (slug) => {
    const article = await this.Article.findOne({ slug })
      .populate({ path: 'author_id', model: this.Author, select: 'name' })
      .populate({ path: 'tags', model: this.Tag, select: 'name' })
      .lean();

    return mapToEntity(article);
  };

  deleteByPk = async (id) => {
    const article = await this.Article.findByIdAndDelete(id);
    return article ? 1 : 0;
  };
}

module.exports = ArticleRepository;
