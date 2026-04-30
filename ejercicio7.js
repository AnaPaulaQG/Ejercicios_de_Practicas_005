//Calculadora de descuento: Si un gasto es mayor a 100, aplica un 15% de descuento; de lo contrario, no apliques nada. Muestra el precio final.

let gasto = 120;
let precioFinal;
if (gasto > 100) {
precioFinal = gasto - (gasto * 0.15);
} else {
precioFinal = gasto;
}
console.log(precioFinal);