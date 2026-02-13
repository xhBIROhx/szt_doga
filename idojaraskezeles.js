import readline from "readline/promises";
import { NapiIdojaras } from "./napiIdojaras.js";

export async function maiidojaras() {
    const nap = new Date().getDay();

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const min = await rl.question('Mi volt a mai minimum hőmérséklet? ');
    
    const max = await rl.question('Mi volt a mai maximum hőmérséklet? ');
    
    const desc = await rl.question('Hogyan írnád le a mai időjárást? ');

    rl.close()
    return new NapiIdojaras(parseInt(nap), parseInt(min), parseInt(max), desc);
}