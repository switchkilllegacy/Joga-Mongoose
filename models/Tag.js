const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
  },
  {
    collection: 'tags',
    versionKey: false,
  },
);

tagSchema.virtual('articles', {
  ref: 'Article',
  localField: '_id',
  foreignField: 'tags',
  justOne: false,
});

module.exports = mongoose.model('Tag', tagSchema);
