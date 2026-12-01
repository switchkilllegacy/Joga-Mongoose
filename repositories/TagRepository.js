const mapToEntity = require('../utils/mapToEntity');

class TagRepository {
  constructor(TagModel) {
    this.Tag = TagModel;
  }

  findAll = async () => {
    const tags = await this.Tag.find().lean();
    return tags.map(mapToEntity);
  };

  findByNameWithArticles = async (name) => {
    const tag = await this.Tag.findOne({ name })
      .populate('articles')
      .lean();

    return mapToEntity(tag);
  };
}

module.exports = TagRepository;
