import mongoose from 'mongoose';
import {Sequelize, DataTypes} from 'sequelize';
import _ from 'lodash';
const casual = require('casual');


export async function connectToDatabase() {
  try {
    await mongoose.connect('mongodb://localhost:27017/government');
    console.log('Connected to database');
  } catch (error) {
    console.error('Error connecting to database:', error);
  }
}

const governmentSchema = new mongoose.Schema({
  name: String,
  state: String,
  country: String,
  population: Number,
  isUnionTerritory: String,
  neigbhoringStates: Array
});

const GovernmentModel = mongoose.model('governments', governmentSchema);

const sequelize = new Sequelize('sqlite::memory:');

const Categories = sequelize.define('categories', {
  category: DataTypes.STRING,
  description: DataTypes.STRING,
});

async function syncAndSeedCategories() {
  try {
    await Categories.sync({ force: true });
    console.log('Categories table created');

    // Seed the categories table with random data
    const categoryData = await Promise.all(
      _.times(5, () => ({
        category: casual.word,
        description: casual.description,
      }))
    );

    console.log('Seeding categories table with random data:', categoryData);
  } catch (error) {
    console.error('Error syncing and seeding categories table:', error);
  }
}

syncAndSeedCategories();

export { GovernmentModel, Categories };
export default GovernmentModel;