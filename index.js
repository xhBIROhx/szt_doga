import { NapiIdojaras } from "./napiIdojaras.js";
import { maiidojaras } from "./idojaraskezeles.js";
import fs from "fs"

let a = new NapiIdojaras(2,-3,5,"felhos");
console.log(a.toString());

let lista = beolvasas();
lista.push(await maiidojaras());
console.table(lista);

function beolvasas() {
    let list = [];
    const lines = fs.readFileSync('idojaras.csv').toString().split('\r\n').slice(1);
    lines.forEach((element) => {
        let parts = element.split(';');
        list.push(new NapiIdojaras(
            parseInt(parts[0]),
            parseInt(parts[1]),
            parseInt(parts[2]),
            parts[3]
        ))
    })
    return list;
}