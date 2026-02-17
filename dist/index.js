"use strict";
//EJERCICIO 1
Object.defineProperty(exports, "__esModule", { value: true });
// class Persona {
//     nombre: string;
//     apellido: string;
//     telefono: string;
//     correo: string;
//     private codIdentificacion: string;
//     constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
//         this.nombre = nombre;
//         this.apellido = apellido;
//         this.telefono = telefono;
//         this.correo = correo;
//         this.codIdentificacion = codIdentificacion;
//     }
// }
// const persona1 = new Persona("Jefferson", "Requeno", "U20250779", "jeffer.requeno@example.com", "ID001");
// console.log(persona1.nombre);
// console.log(persona1.apellido);
// console.log(persona1.telefono);
// console.log(persona1.correo);
//EJERCICIO 2
// class Producto{
//     nombre: string;
//     precio: number;
//     cantidad: number;
//     descuento: number;
//     constructor(nombre: string, precio: number, cantidad: number, descuento: number) {
//         this.nombre = nombre;
//         this.precio = precio;
//         this.cantidad = cantidad;
//         this.descuento = descuento;
//     }
//     calcularTotal(): void {
//         const totalSinDescuento = this.precio * this.cantidad;
//         const descuentoAplicado = totalSinDescuento * (this.descuento / 100);
//         const iva = (totalSinDescuento - descuentoAplicado) * 0.12; 
//         const totalAPagar = totalSinDescuento - descuentoAplicado + iva;
//         console.log(`cantidad de producto: ${this.cantidad}`);
//         console.log(`Precio: $${this.precio}`);
//         console.log(`Descuento: $${descuentoAplicado}`);
//         console.log(`Iva: $${iva}`);
//         console.log(`Total a pagar: $${totalAPagar}`);
//     }
// }
// const producto1 = new Producto("Laptopp", 1000, 6, 10);
// producto1.calcularTotal();
//EJERCICIO 3 
class Persona {
    constructor(nombre, fechaNacimiento) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }
    calcularEdad() {
        const hoy = new Date();
        const diferencia = hoy.getTime() - this.fechaNacimiento.getTime();
        const edadEnMilisegundos = diferencia / (1000 * 60 * 60 * 24 * 365.25);
        return Math.floor(edadEnMilisegundos);
    }
    obtenerEstado() {
        const edad = this.calcularEdad();
        switch (true) {
            case (edad >= 0 && edad <= 2):
                return "bebé";
            case (edad > 2 && edad <= 10):
                return "niño/niña";
            case (edad > 10 && edad <= 14):
                return "preadolescente";
            case (edad > 14 && edad <= 17):
                return "adolescente";
            case (edad >= 18 && edad <= 30):
                return "joven";
            case (edad > 30 && edad <= 50):
                return "adulto";
            default:
                return "adulto mayor";
        }
    }
}
const persona2 = new Persona("Pocho", new Date(2006, 5, 15));
console.log(`La edad de ${persona2.nombre} es: ${persona2.calcularEdad()} años`);
console.log(`El estado de ${persona2.nombre} es: ${persona2.obtenerEstado()}`);
//# sourceMappingURL=index.js.map