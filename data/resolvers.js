import GovernmentModel from './dbConnectors.js';

const resolvers = {
  getGovernment: async ({ id }) => {
    try {
      return await GovernmentModel.findById(id);
    } catch (error) {
      console.error('Error fetching government:', error);
      throw new Error(error.message || error);
    }
  },
  getAllGovernments: async () => {
    try {
      return await GovernmentModel.find({});
    } catch (error) {
      console.error('Error fetching all governments:', error);
      throw new Error(error.message || error);
    }
  },
  createGovernment: async ({ input }) => {
    const government = new GovernmentModel({
      name: input.name,
      state: input.state,
      country: input.country,
      population: input.population,
      isUnionTerritory: input.isUnionTerritory,
      neigbhoringStates: input.neigbhoringStates  
    });

    government.id = government._id;
    try {
      await government.save();
      return government;
    } catch (error) {
      console.error('Error creating government:', error);
      throw new Error(error.message || error);
    }
  },
  updateGovernment: async ({ input }) => {
    try {
      const updateGovernment = await GovernmentModel.findOneAndUpdate(
        { _id: input.id },
        input,
        { new: true }
      );
      return updateGovernment;
    } catch (error) {
      console.error('Error updating government:', error);
      throw new Error(error.message || error);
    }
  },
  deleteGovernment: async ({ id }) => {
    try {
      const deletedGovernment = await GovernmentModel.deleteOne({ _id: id });
      return deletedGovernment;
    } catch (error) {
      console.error('Error deleting government:', error);
      throw new Error(error.message || error);
    }
  }
};

export default resolvers;