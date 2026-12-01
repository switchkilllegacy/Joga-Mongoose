const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const connectToDatabase = require('./database/connection');
const Application = require('./app');
const Article = require('./models/Article');
const Author = require('./models/Author');
const Tag = require('./models/Tag');

const start = async () => {
  try {
    await connectToDatabase();
    const application = new Application(mongoose, { Article, Author, Tag });
    application.start();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exitCode = 1;
  }
};

start();
