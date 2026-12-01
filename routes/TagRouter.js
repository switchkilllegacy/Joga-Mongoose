const express = require('express');

class TagRouter {
  constructor(tagController) {
    this.router = express.Router();
    this.tagController = tagController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.get('/tags', this.tagController.getAllTags);
    this.router.get('/tag/:name', this.tagController.getTagArticles);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = TagRouter;
