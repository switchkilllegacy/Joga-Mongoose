module.exports = {
  async up(db) {
    await db.createCollection('tags');
    await db.collection('tags').createIndex({ name: 1 }, { unique: true });
    await db
      .collection('articles')
      .createIndex({ tags: 1 }, { name: 'tags_index' });
  },

  async down(db) {
    await db.collection('articles').dropIndex('tags_index');
    await db.collection('tags').drop();
  },
};
