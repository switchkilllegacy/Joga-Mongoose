const articleTagNames = {
  'introduction-to-ashtanga': ['yogapractice', 'yogainspiration'],
  'morning-vinyasa-flow-routine': ['yogapractice', 'wellness'],
  'secrets-of-a-yoga-teacher': ['nature', 'spiritual', 'sport'],
};

module.exports = {
  async up(articleModel, tagModel) {
    const slugs = Object.keys(articleTagNames);
    const tagNames = [...new Set(Object.values(articleTagNames).flat())];
    const [articles, tags] = await Promise.all([
      articleModel.find({ slug: { $in: slugs } }).select('slug').lean(),
      tagModel.find({ name: { $in: tagNames } }).select('name').lean(),
    ]);

    const articlesBySlug = new Map(
      articles.map((article) => [article.slug, article]),
    );
    const tagsByName = new Map(tags.map((tag) => [tag.name, tag]));
    const missingSlugs = slugs.filter((slug) => !articlesBySlug.has(slug));
    const missingTags = tagNames.filter((name) => !tagsByName.has(name));

    if (missingSlugs.length || missingTags.length) {
      throw new Error(
        `Missing seed data. Articles: ${
          missingSlugs.join(', ') || 'none'
        }; tags: ${missingTags.join(', ') || 'none'}.`,
      );
    }

    for (const [slug, names] of Object.entries(articleTagNames)) {
      await articleModel.updateOne(
        { slug },
        {
          $addToSet: {
            tags: {
              $each: names.map((name) => tagsByName.get(name)._id),
            },
          },
        },
        { runValidators: true },
      );
    }
  },
};
