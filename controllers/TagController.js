class TagController {
  constructor(tagService) {
    this.tagService = tagService;
  }

  getAllTags = async (req, res, next) => {
    try {
      const tags = await this.tagService.getAllTags();

      res.status(200).json({ tags });
    } catch (error) {
      next(error);
    }
  };

  getTagArticles = async (req, res, next) => {
    try {
      const tag = await this.tagService.getTagArticles(req.params.name);

      res.status(200).json({ tag });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = TagController;
