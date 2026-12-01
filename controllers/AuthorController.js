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
    const { id } = req.params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return res.status(400).json({
        error: 'Author ID must be a valid MongoDB ObjectId',
      });
    }

    try {
      const author = await this.authorService.getAuthorArticles(id);

      res.status(200).json({
        author,
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = AuthorController;
