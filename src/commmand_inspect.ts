import { State } from "./state.js";

export async function commandInspect(state: State, name?: string): Promise<void> {

    if (!name){
        throw new Error("name is required")
    }

    const pokemon = state.pokedex[name]
    if (!pokemon){
        console.log("you have not caught that pokemon")
    }else{
        console.log(`Name: ${pokemon.name}`)
        console.log(`Height: ${pokemon.height}`)
        console.log(`weight: ${pokemon.weight}`)
        console.log("Stats: ")
            for (const stat of pokemon.stats){
                console.log(`-${stat.stat.name}: ${stat.base_stat}`)
            }
        console.log("Types: ")    
        for (const type of pokemon.types){
            console.log(`-${type.type.name}`)
        }
    }
}