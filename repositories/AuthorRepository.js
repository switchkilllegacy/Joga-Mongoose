const mapToEntity = require('../utils/mapToEntity');

class AuthorRepository {
  constructor(AuthorModel) {
    this.Author = AuthorModel;
  }

  findAll = async () => {
    const authors = await this.Author.find().lean();
    return authors.map(mapToEntity);
  };

  findByIdWithArticles = async (id) => {
    if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) {
      return null;
    }

    const author = await this.Author.findById(id)
      .populate('articles')
      .lean();

    return mapToEntity(author);
  };
}

module.exports = AuthorRepository;
