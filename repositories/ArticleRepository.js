const { toArticle } = require('./mappers');

class ArticleRepository {
  constructor(ArticleModel, AuthorModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
  }

  findAll = async () => {
    const articles = await this.Article.find().lean();
    return articles.map(toArticle);
  };

  findBySlug = async (slug) => {
    const article = await this.Article.findOne({ slug })
      .populate({ path: 'author_id', model: this.Author, select: 'name' })
      .lean();

    return article ? toArticle(article) : null;
  };

  create = async (articleData) => {
    const article = await this.Article.create(articleData);
    return toArticle(article.toObject());
  };

  findByPk = async (id) => {
    const article = await this.Article.findById(id).lean();
    return article ? toArticle(article) : null;
  };

  updateByPk = async (id, articleData) => {
    const article = await this.Article.findByIdAndUpdate(id, articleData, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();

    return article ? toArticle(article) : null;
  };

  deleteByPk = async (id) => {
    const article = await this.Article.findByIdAndDelete(id);
    return article ? 1 : 0;
  };
}

module.exports = ArticleRepository;
