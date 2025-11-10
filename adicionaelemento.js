/*const notas = [10, 6, 8];

notas.push(7);// método .push() sempre adiciona o valor no final do array
// o push é uma função que funciona somente se tiver associado a um array
const media = (notas[0] + notas[1] + notas[2] + notas[3]) / notas.length;

console.log(media);*/

/*
const arrayOriginal = ['Maria', 'Carlos', 'Eduardo', 'Samanta'];
const arrayConcat = arrayOriginal.concat('André', 'Fernanda');
//const arrayConcat = arrayOriginal.concat(["André", "Fernanda"], ["Ricardo", "Ana"], ["Marcelo", "Bia"])

console.log(arrayConcat);
console.log(arrayOriginal);
*/

const arrayOriginal = [50, 60, 70];
const arrayConcat = arrayOriginal.concat([80, [90, 100]]);

console.log(arrayConcat);
console.log(arrayOriginal);
