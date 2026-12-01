const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const mongoose = require('mongoose');
const connectToDatabase = require('../database/connection');
const Author = require('../models/Author');
const Article = require('../models/Article');
const Tag = require('../models/Tag');
const authorSeeder = require('./author-seeder');
const articleSeeder = require('./article-seeder');
const tagSeeder = require('./tag-seeder');
const articleTagSeeder = require('./article-tag-seeder');

const runSeeders = async () => {
  try {
    await connectToDatabase();
    await authorSeeder.up(Author);
    await articleSeeder.up(Article, Author);
    await tagSeeder.up(Tag);
    await articleTagSeeder.up(Article, Tag);
    console.log(
      'Authors, articles, tags, and article-tag links seeded successfully',
    );
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

runSeeders();
