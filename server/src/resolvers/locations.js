const locationResolvers = {
    Location: {
        id: (parent) => parent.locationId,
        name: (parent, _, { dataSources }) => {
            return dataSources.locationsDb.getLocationName(parent.locationId);
        },
        evolution_criteria_name: (parent) => parent.evolution_criteria_name,
        games: (parent, _, { dataSources }) => {
            return dataSources.locationsDb.getLocationGameIds(parent.locationId);
        },
        region: (parent, _, { dataSources }) => {
            return dataSources.locationsDb.getLocationRegionId(parent.locationId);
        },
        pokemon: (parent, _, { dataSources }) => {
            return dataSources.locationsDb.getLocationPokemonIds(parent.locationId);
        },
    }
}

module.exports = { locationResolvers }