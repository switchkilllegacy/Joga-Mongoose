const { toArticle, toAuthor } = require('./mappers');

class AuthorRepository {
  constructor(AuthorModel, ArticleModel) {
    this.Author = AuthorModel;
    this.Article = ArticleModel;
  }

  findAll = async () => {
    const authors = await this.Author.find().lean();
    return authors.map(toAuthor);
  };

  findByPk = async (id) => {
    const author = await this.Author.findById(id).lean();

    if (!author) {
      return null;
    }

    const articles = await this.Article.find({ author_id: author._id }).lean();

    return {
      ...toAuthor(author),
      articles: articles.map(toArticle),
    };
  };
}

module.exports = AuthorRepository;
