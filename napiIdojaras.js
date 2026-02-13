export class NapiIdojaras {
    constructor(nap,minT,maxT,idojaras) {
        this.nap = nap;
        this.minT = minT;
        this.maxT = maxT;
        this.idojaras = idojaras;
    }

    toString() {
        return this.nap+". nap, min: "+this.minT+", max: "+this.maxT+", idojaras: "+this.idojaras;
    }
}