import { State } from "./state.js"

export async function commandHelp(state: State): Promise<void>{
    console.log(`Welcome to the Pokedex!
Usage: 
`)
for (const command of Object.entries(state.commands)){
    console.log(`${command[0]}: ${command[1].description}`)
}
}