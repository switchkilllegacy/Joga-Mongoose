const ArticleService = require('./ArticleService');

const ARTICLE_FIELDS = ['name', 'slug', 'image', 'body', 'author_id', 'tags'];
const REQUIRED_ARTICLE_FIELDS = [
  'name',
  'slug',
  'image',
  'body',
  'author_id',
];

const badRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const validateArticleData = (data, partial = false) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw badRequest('Article data must be an object');
  }

  if (partial && Object.keys(data).length === 0) {
    throw badRequest('At least one article field must be provided');
  }

  const allowedFields = partial
    ? [...ARTICLE_FIELDS, 'published']
    : ARTICLE_FIELDS;
  if (Object.keys(data).some((field) => !allowedFields.includes(field))) {
    throw badRequest('Article data contains unsupported fields');
  }

  if (
    !partial &&
    REQUIRED_ARTICLE_FIELDS.some(
      (field) => !Object.prototype.hasOwnProperty.call(data, field),
    )
  ) {
    throw badRequest(
      'Article name, slug, image, body, and author_id are required',
    );
  }

  const validatedData = {};

  for (const [field, value] of Object.entries(data)) {
    if (['name', 'slug', 'image', 'body'].includes(field)) {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw badRequest(`${field} must be a non-empty string`);
      }
      validatedData[field] = value;
      continue;
    }

    if (field === 'author_id') {
      if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) {
        throw badRequest('author_id must be a valid MongoDB ObjectId');
      }
      validatedData[field] = value;
      continue;
    }

    if (field === 'published') {
      if (
        typeof value !== 'string' ||
        value.trim().length === 0 ||
        Number.isNaN(Date.parse(value))
      ) {
        throw badRequest('published must be a valid date');
      }
      validatedData[field] = new Date(value);
      continue;
    }

    if (
      field === 'tags' &&
      (!Array.isArray(value) ||
        value.some(
          (tagId) =>
            typeof tagId !== 'string' || !/^[a-f\d]{24}$/i.test(tagId),
        ))
    ) {
      throw badRequest('tags must be an array of valid MongoDB ObjectIds');
    }

    validatedData[field] = value;
  }

  return validatedData;
};

class ArticleAdminService extends ArticleService {
  createArticle = async (articleData) => {
    const validatedData = validateArticleData(articleData);

    return await this.articleRepository.create({
      ...validatedData,
      published: new Date(),
    });
  };

  getArticleById = async (id) => {
    const article = await this.articleRepository.findByPk(id);

    if (!article) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return article;
  };

  updateArticle = async (id, articleData) => {
    const article = await this.articleRepository.updateByPk(
      id,
      validateArticleData(articleData, true),
    );

    if (!article) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return article;
  };

  deleteArticle = async (id) => {
    const deletedCount = await this.articleRepository.deleteByPk(id);

    if (deletedCount === 0) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }
  };
}

module.exports = ArticleAdminService;
