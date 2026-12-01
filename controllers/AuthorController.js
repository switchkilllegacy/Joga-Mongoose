class AuthorController {
  constructor(authorService) {
    this.authorService = authorService;
  }

  getAllAuthors = async (req, res, next) => {
    try {
      const authors = await this.authorService.getAllAuthors();

      res.status(200).json({
        authors,
      });
    } catch (error) {
      next(error);
    }
  };

  getAuthorArticles = async (req, res, next) => {
    try {
      const author = await this.authorService.getAuthorArticles(req.params.id);

      res.status(200).json({
        author,
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = AuthorController;
