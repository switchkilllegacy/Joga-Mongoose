const toId = (value) => (value == null ? value : String(value._id || value));

const toAuthor = (author) => {
  const { _id, ...fields } = author;
  return {
    id: toId(_id),
    ...fields,
  };
};

const toArticle = (article) => {
  const { _id, author_id: authorReference, ...fields } = article;
  const result = {
    id: toId(_id),
    ...fields,
  };

  if (authorReference == null) {
    result.author_id = authorReference;
  } else if (
    typeof authorReference === 'object' &&
    'name' in authorReference
  ) {
    result.author_id = toAuthor(authorReference);
  } else {
    result.author_id = toId(authorReference);
  }

  return result;
};

module.exports = { toArticle, toAuthor };
