import { ShallowLocations } from "./pokeapi.js"
import { State } from "./state.js"

export async function commandMapB(state: State):Promise<void>{
    let locations: ShallowLocations  

    if (state.prevLocationURL){
        locations = await state.Pokeapi.fetchLocations(state.prevLocationURL)
        const results = locations["results"]
        for (const result of results){
            console.log(result["name"])
        }
        return 
    }

    console.log("you're on the first page")

}
