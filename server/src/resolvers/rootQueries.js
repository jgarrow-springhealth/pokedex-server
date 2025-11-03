const rootQueryResolvers = {
    Query: {
        allPokemon: (_, args, { dataSources }) => {
            return dataSources.pokemonDb.getAllPokemonIds(args.limit, args.filter, args.page, args.pageSize);
        },
        allAbilities: (_, __, { dataSources }) => {
            return dataSources.abilitiesDb.getAllAbilityIds();
        },
        allTypes: async (_, __, { dataSources }) => {
            const typeIds = await dataSources.typesDb.getAllTypeIds();
            return typeIds.map((type) => {
                return {
                    typeId: type,
                };
            });
        },
        allEggGroups: (_, __, { dataSources }) => {
            return dataSources.eggGroupsDb.getAllEggGroupIds();
        },
        allLocations: async (_, __, { dataSources }) => {
            const locationIds = await dataSources.locationsDb.getAllLocationIds();
            return locationIds.map((location) => {
                return {
                    locationId: location,
                };
            });
        },
        allMoves: async (_, __, { dataSources }) => {
            const moveIds = await dataSources.movesDb.getAllMoveIds();
            return moveIds.map((move) => {
                return {
                    moveId: move,
                };
            });
        },
        allRegions: (_, __, { dataSources }) => {
            return dataSources.regionsDb.getAllRegionIds();
        },
        allGames: (_, __, { dataSources }) => {
            return dataSources.gamesDb.getAllGameIds();
        },
        allItems: async (_, __, { dataSources }) => {
            const itemIds = await dataSources.itemsDb.getAllItemIds();
            return itemIds.map((item) => {
                return {
                    itemId: item,
                };
            });
        },
        pokemon: async (_, args, { dataSources }) => {
            if (args.id) {
                return args.id;
            } else if (args.name) {
                const pokemonId = await dataSources.pokemonDb.getPokemonIdByName(args.name);
                return pokemonId;
            }
            return null;
        },
        searchForPokemon: async (_, args, { dataSources }) => {
            const pokemonIds = await dataSources.pokemonDb.searchPokemon(args.name, args.nat_dex_number);
            return pokemonIds;
        },
        game: (_, args) => args.id,
        region: (_, args) => args.id,
        move: (_, args) => {
            return { moveId: args.id };
        },
        location: (_, args) => args.id,
        type: (_, args) => args.id,
        eggGroup: (_, args) => args.id,
        ability: (_, args) => {
            return { abilityId: args.id };
        },
        trainer: (_, args) => {
            return args.id
        }
    },
    Mutation: {
        addPokemonToParty: (_, args, { dataSources }) => {
            return dataSources.trainersDb.addPokemonToParty(args.trainerId, args.pokemonId);
        },
        removePokemonFromParty: (_, args, { dataSources }) => {
            return dataSources.trainersDb.removePokemonFromParty(args.trainerId, args.pokemonId);
        },
        editTrainerName: (_, args, { dataSources }) => {
            return dataSources.trainersDb.editTrainerName(args.trainerId, args.name);
        }
    }
}

module.exports = { rootQueryResolvers }
