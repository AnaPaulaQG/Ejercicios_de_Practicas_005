//Verificador de correo: Crea una variable email. Si contiene el carácter "@", imprime "Correo válido", de lo contrario, imprime "Correo inválido".

const rl=require("readline-sync")
let email = rl.question("escribi tu email: ")
if (email.includes("@")) {
console.log("Correo válido");
} else {
console.log("Correo inválido");
}
