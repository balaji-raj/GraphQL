import {buildSchema, schema} from 'graphql';

const schemaRoot = buildSchema(`

    type Government {
        id: ID
        name: String
        state: String
        country: String
        population: Int
        isUnionTerritory: isUnionTerritory
        neigbhoringStates: [State]!
    }
    type State {
        name: String
    }

    enum isUnionTerritory {
        YES
        NO
    }
    type Query {
        getGovernment(id: ID): Government
        getAllGovernments: [Government]
    }

    input StateInput {
        name: String
    }

    input GovernmentInput {
        id: ID
        name: String
        state: String
        country: String
        population: Int
        isUnionTerritory: isUnionTerritory
        neigbhoringStates: [StateInput]!
    }

    type Mutation {
        createGovernment(input: GovernmentInput): Government
        updateGovernment(input: GovernmentInput): Government
        deleteGovernment(id: ID): Government
    }
`); 

export default schemaRoot; 