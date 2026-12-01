module.exports = {
  async up(db, client) {
    await db.createCollection('articles');

    await db.collection('articles').createIndex({ slug: 1 }, { unique: true });

    await db
      .collection('articles')
      .createIndex({ author_id: 1 }, { name: 'author_id_index' });
  },

  async down(db) {
    await db.collection('articles').drop();
  },
};
