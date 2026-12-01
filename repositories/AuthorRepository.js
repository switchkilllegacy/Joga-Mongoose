const { toArticle, toAuthor } = require('./mappers');

class AuthorRepository {
  constructor(AuthorModel) {
    this.Author = AuthorModel;
  }

  findAll = async () => {
    const authors = await this.Author.find().lean();
    return authors.map(toAuthor);
  };

  findByIdWithArticles = async (id) => {
    if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) {
      return null;
    }

    const author = await this.Author.findById(id)
      .populate('articles')
      .lean();

    if (!author) {
      return null;
    }

    return {
      ...toAuthor(author),
      articles: (author.articles || []).map(toArticle),
    };
  };
}

module.exports = AuthorRepository;
