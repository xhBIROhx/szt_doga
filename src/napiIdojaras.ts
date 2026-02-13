export class NapiIdojaras {
    nap: number;
    minT: number;
    maxT: number;
    idojaras: string;
    constructor(nap,minT,maxT,idojaras) {
        if (nap < 0 || nap > 6) {
            throw new Error("nap out of range");
        }
        this.nap = nap;
        this.minT = minT;
        this.maxT = maxT;
        this.idojaras = idojaras;
    }

    toString() : string{
        return ""+this.nap+". nap, min: "+this.minT+", max: "+this.maxT+", idojaras: "+this.idojaras;
    }
}