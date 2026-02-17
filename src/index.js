"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//crear objeto con la clase
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    saludar() {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
    }
}
const persona1 = new Persona('Juan', 30);
persona1.saludar();
//# sourceMappingURL=index.js.map