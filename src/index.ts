import { NapiIdojaras } from "./napiIdojaras.ts";
import { maiidojaras } from "./idojaraskezeles.ts";
import fs from "fs"

let a = new NapiIdojaras(2,-3,5,"felhos");
console.log(a.toString());

let lista = beolvasas();
lista.push(await maiidojaras());
console.table(lista);

let max = lista[0];
lista.splice(1).forEach((element) => {
    if (element.maxT > max.maxT) {
        max = element
    }
});
console.log("legmelegebb nap: "+ max.toString())

function beolvasas() : NapiIdojaras[]{
    let list: NapiIdojaras[] = [];
    const lines = fs.readFileSync('src/idojaras.csv').toString().split('\r\n').slice(1);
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