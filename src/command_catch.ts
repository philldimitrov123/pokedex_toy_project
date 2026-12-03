import { State } from "./state.js";

export async function commandCatch(state: State, name?: string): Promise<void> {

    if (!name){
        throw new Error("name is required")
    }

    try{
        const result = await state.Pokeapi.fetchPokemon(name)
        const range = result.base_experience
        const number1 = Math.floor((range as number) / 10)
        console.log(number1)
        const number2 = Math.floor(Math.random() * number1 + 1)
        console.log(number2)

        console.log(`Throwing a Pokeball at ${name}...`)

        if(number1 === number2){
            state.pokedex[name] = result
            console.log(`${name} was caught!`)
        }else{
            console.log(`${name} escaped!`)
        }

    }catch(err){
        console.log(err)
    }
}