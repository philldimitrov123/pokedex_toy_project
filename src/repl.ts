import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.trim().toLocaleLowerCase().split(" ").filter((word) => word !== "")
}




export async function startREPL(state: State): Promise<void>{
    const RI = state.interface
    const commands = state.commands


    RI.prompt()
    RI.on("line", async(line) => {
      const input = cleanInput(line)
      if (!input){
        RI.prompt()
      
      }else if (input.length === 2){
        try{
          await commands[input[0]].callback(state, input[1])
        }catch(err){
          console.log(err)
        }
      }else{
        try{
          await commands[input[0]].callback(state)
        }catch(err){
          console.log(err)
        }
      }

      RI.prompt()
    })
}