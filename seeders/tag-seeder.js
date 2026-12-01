module.exports = {
  async up(tagModel) {
    const names = [
      'yogapractice',
      'yogainspiration',
      'wellness',
      'nature',
      'spiritual',
      'sport',
      'yogateacher',
    ];

    for (const name of names) {
      await tagModel.updateOne(
        { name },
        { $setOnInsert: { name } },
        { upsert: true, runValidators: true },
      );
    }
  },
};
