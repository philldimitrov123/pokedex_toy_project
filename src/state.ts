import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js"
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./commmand_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { Pokemon } from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, name?: string) => Promise<void>;
}

export type State = {
    commands: Record<string, CLICommand>,
    interface: Interface,
    Pokeapi: PokeAPI,
    nextLocationsURL: string,
    prevLocationURL: string,
    pokedex: Record<string, Pokemon>
}

export type CacheEntry<T> = {
    createdAt: number,
    val: T
}

export function initState (): State {
    return {
        commands: {
            exit: {
                name: "exit",
                description: "Exit the Pokedex",
                callback: commandExit,
                },
            help: {
                name: "help",
                description: "Displays a help message",
                callback: commandHelp,
                },
            map: {
                name: "map",
                description: "gets pokemon areas",
                callback: commandMap,
                },
            mapb: {
                name: "mapb",
                description: "gets pokemon areas",
                callback: commandMapB,
                },
            explore: {
                name: "explore",
                description: "gets single location data",
                callback: commandExplore,
            },
            catch: {
                name: "catch",
                description: "catch a pokemon",
                callback: commandCatch
            },
            inspect: {
                name: "inspect",
                description: "inspect a pokemon",
                callback: commandInspect
            },
            pokedex: {
                name: "pokedex",
                description: "view pokedex",
                callback: commandPokedex
            },
            
        },
        interface: createInterface({
                        input: process.stdin,
                        output: process.stdout,
                        prompt: "> "
                        }),
        Pokeapi: new PokeAPI(300_000),
        nextLocationsURL: "",
        prevLocationURL: "",
        pokedex: {}
     }
    }