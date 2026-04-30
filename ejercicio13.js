//Función saludo: Crea una función que reciba un nombre como parámetro y devuelva el texto "¡Hola, [nombre]!".

const rl=require("readline-sync")
nombre = rl.question("escribi un nombre: ")
console.log("Hola, " + nombre)