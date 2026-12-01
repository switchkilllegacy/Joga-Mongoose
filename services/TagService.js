class TagService {
  constructor(tagRepository) {
    this.tagRepository = tagRepository;
  }

  getAllTags = async () => {
    return await this.tagRepository.findAll();
  };

  getTagArticles = async (name) => {
    const tag = await this.tagRepository.findByNameWithArticles(name);

    if (!tag) {
      const error = new Error(`Tag "${name}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return tag;
  };
}

module.exports = TagService;
