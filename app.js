const express = require('express');

const ArticleRepository = require('./repositories/ArticleRepository');
const ArticleAdminRepository = require('./repositories/ArticleAdminRepository');
const ArticleService = require('./services/ArticleService');
const ArticleAdminService = require('./services/ArticleAdminService');
const ArticleController = require('./controllers/ArticleController');
const ArticleRouter = require('./routes/ArticleRouter');
const AuthorRepository = require('./repositories/AuthorRepository');
const AuthorService = require('./services/AuthorService');
const AuthorController = require('./controllers/AuthorController');
const AuthorRouter = require('./routes/AuthorRouter');
const TagRepository = require('./repositories/TagRepository');
const TagService = require('./services/TagService');
const TagController = require('./controllers/TagController');
const TagRouter = require('./routes/TagRouter');
const ArticleAdminController = require('./controllers/admin/ArticleAdminController');
const ArticleAdminRouter = require('./routes/ArticleAdminRouter');
const ErrorHandler = require('./middleware/errorHandler');

class Application {
  constructor(database, models) {
    this.database = database;
    this.models = models;
    this.app = express();
    this.port = process.env.PORT || 3012;
    this.errorHandler = new ErrorHandler();

    this.initMiddlewares();
    this.initRoutes();
  }

  initMiddlewares() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  initRoutes() {
    const articleRepository = new ArticleRepository(
      this.models.Article,
      this.models.Author,
      this.models.Tag,
    );
    const articleService = new ArticleService(articleRepository);
    const articleController = new ArticleController(articleService);
    const articleRouter = new ArticleRouter(articleController);
    const articleAdminRepository = new ArticleAdminRepository(
      this.models.Article,
      this.models.Author,
      this.models.Tag,
    );
    const articleAdminService = new ArticleAdminService(articleAdminRepository);
    const articleAdminController = new ArticleAdminController(
      articleAdminService,
    );
    const articleAdminRouter = new ArticleAdminRouter(articleAdminController);

    const authorRepository = new AuthorRepository(this.models.Author);
    const authorService = new AuthorService(authorRepository);
    const authorController = new AuthorController(authorService);
    const authorRouter = new AuthorRouter(authorController);

    const tagRepository = new TagRepository(this.models.Tag);
    const tagService = new TagService(tagRepository);
    const tagController = new TagController(tagService);
    const tagRouter = new TagRouter(tagController);

    this.app.use('/', articleRouter.getRouter());
    this.app.use('/', articleAdminRouter.getRouter());
    this.app.use('/', authorRouter.getRouter());
    this.app.use('/', tagRouter.getRouter());
    this.app.use((req, res, next) => {
      const error = new Error(`Route ${req.method} ${req.path} not found`);
      error.statusCode = 404;
      next(error);
    });
    this.app.use(this.errorHandler.handleError);
  }

  start() {
    return this.app.listen(this.port, () => {
      console.log(`Yoga Blog server is running on port ${this.port}`);
    });
  }
}

module.exports = Application;
