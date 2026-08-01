const { get } = require("http");

class Government {
  constructor(
    id,
    { name, state, country, population, isUnionTerritory, neigbhoringStates },
  ) {
    this.id = id;
    this.name = name;
    this.state = state;
    this.country = country;
    this.population = population;
    this.isUnionTerritory = isUnionTerritory;
    this.neigbhoringStates = neigbhoringStates;
  }
}

const governmentData = {};

const resolvers = {
    getGovernment: ({id}) => {
        return new Government(id, governmentData[id]);
    },
    createGovernment: ({ input }) => {
    let id = require("crypto").randomBytes(10).toString("hex");
    governmentData[id] = input;
    return new Government(id, input);
    },
};

export default resolvers;