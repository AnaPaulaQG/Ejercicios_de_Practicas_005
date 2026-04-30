//Filtrado básico: Dado un array de números [2, 8, 15, 4, 22, 7], recorre el array e imprime solo los que sean mayores a 10.

let numeros = [2, 8, 15, 4, 22, 7];
for (let i = 0; i < numeros.length; i++) {
if (numeros[i] > 10) {
console.log(numeros[i]);
}
}