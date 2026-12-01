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

  if (authorReference != null) {
    const isPopulated =
      typeof authorReference === 'object' && 'name' in authorReference;
    result.author_id = toId(
      isPopulated ? authorReference._id : authorReference,
    );

    if (isPopulated) {
      result.author = toAuthor(authorReference);
    }
  }

  return result;
};

module.exports = { toArticle, toAuthor };
