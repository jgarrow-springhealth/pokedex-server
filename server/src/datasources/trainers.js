const { SQLDataSource } = require('datasource-sql');

class TrainerDatabase extends SQLDataSource {
  async getTrainerName(trainerId) {
    const queryRes = await this.knex
      .first()
      .select('t.name')
      .from('pokemon_v2_trainer as t')
      .where('t.id', trainerId)

    return queryRes ? queryRes.name : null;
  }

  async editTrainerName(trainerId, name) {
    const queryRes = await this.knex
      .update({ name })
      .from('pokemon_v2_trainer')
      .where('id', trainerId)
      .returning('*')

    return queryRes[0] ? queryRes[0].id : null;
  }

  async getParty(trainerId) {
    const queryRes = await this.knex
      .select('p.pokemon_id')
      .from('pokemon_v2_party as p')
      .where('p.trainer_id', trainerId)

    const pokemonIds = queryRes.map((partyRow) => partyRow.pokemon_id).filter(Boolean);

    return pokemonIds;
  }

  async addPokemonToParty(trainerId, pokemonId) {
    const queryRes = await this.knex
      .insert({
        trainer_id: trainerId,
        pokemon_id: pokemonId
      })
      .into('pokemon_v2_party')
      .returning('*')

    if (queryRes[0]) {
      // return queryRes[0].trainerId
      return queryRes[0].pokemon_id
    }

    return null
  }

  async removePokemonFromParty(trainerId, pokemonId) {
    const subquery = this.knex()
      .from('pokemon_v2_party')
      .select('id')
      .where({ trainer_id: trainerId, pokemon_id: pokemonId })
      .limit(1);
    
    const numDeletedPokemon = await this.knex()
      .from('pokemon_v2_party')
      .where('id', 'in', subquery)
      .del()
    
    // return numDeletedPokemon ? trainerId : null
    return numDeletedPokemon ? pokemonId : null
  }
}

module.exports = TrainerDatabase;
