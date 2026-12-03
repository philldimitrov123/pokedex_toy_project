import { State } from "./state.js";

export async function commandExplore(state: State, name?: string,): Promise<void> {
    try{
        if (!name){
            throw new Error("Location name required")
        }
        const result = await state.Pokeapi.fetchLocation(name)

        console.log(`Exploring ${result.name}...`)
        console.log("Found Pokemon: ")
        for (const encounters of result.pokemon_encounters){
            console.log(`- ${encounters.pokemon.name}`)
        }

    }catch(err){
        console.log(err)
    }
}