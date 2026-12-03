import { ShallowLocations } from "./pokeapi.js"
import { State } from "./state.js"

export async function commandMap(state: State): Promise<void>{
    let locations: ShallowLocations  

    if (state.nextLocationsURL){
        locations = await state.Pokeapi.fetchLocations(state.nextLocationsURL)
        state.prevLocationURL = state.nextLocationsURL
    }else{
        locations = await state.Pokeapi.fetchLocations()
    }
    const results = locations["results"]

    for (const result of results){
        console.log(result["name"])
    }

    state.nextLocationsURL = locations['next'] 
}