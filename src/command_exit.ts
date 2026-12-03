import { State } from "./state.js"

export function commandExit(state: State): Promise<void>{
    console.log("Closing the Pokedex... Goodbye!")
    state.interface.close()
    state.Pokeapi.closeCache()
    process.exit(0)
}