/* AULA
const notas = [10, 6.5, 8, 7.5];

let somaDasNotas = 0;

for ( let nota of notas) { // for... of percorre objetos interativos, array, map, set e assim por diante 
    somaDasNotas += nota;
}

const media = somaDasNotas / notas.length;

console.log(`a média das notas é ${media}`);
*/

//EXERCICIO

//carolina usou for e for off para calcular um desconto de 10%
/*
const precos = [ 5.5, 6.2, 14, 19.5];

let desconto = 0.90;

for (let i = 0; i < precos.length; i++) {
    precos[i] = precos[i] * desconto;
}

console.log(precos);

const precos2 = [ 5.5, 6.2, 14, 19.5];

let desconto2 = 0.90;

for (let preco of precos2) {
    preco = precos2 * desconto;
}

console.log(precos2);
*/
/*
const numeros = [5, 8, 6, 10, 7];
let soma = 0;

for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

const media = soma / numeros.length;

console.log("A média dos números é:", media);
*/

//percorrer um array do fim ao início:
/*
const numeros = [100, 200, 300, 400, 500, 600];
 
for (let i = numeros.length - 1; i >= 0; i--) {
  console.log(numeros[i]);
}
*/

//alterar quantidade incrementada ou decrementada utilizando o mesmo código acima alterando o decremento i-=.
/*
const numeros = [100, 200, 300, 400, 500, 600];
 
for (let i = numeros.length - 1; i >= 0; i -= 2) {
  console.log(numeros[i]);
}
*/
// o valor de i será diminuido de 2 em 2 a cada interação ( i -= 2 é igual a i = i - 2 ) logo oa valores de i serão 5,3 e 1 .

//controle sobre a condição de execução para isso alteramos esse ultimo codigo para ter a condição numeros[i] > 300:
/*
const numeros = [100, 200, 300, 400, 500, 600];
 
for (let i = numeros.length - 1; numeros[i] >= 300; i -= 2) {
  console.log(numeros[i]);
}
*/

//usando a estrutura for apenas para percorrer arrays, podendo ser utilizada para repetir qualquer instrução conforme a necessidade.
//criando um array dinamico com todos os numeros pares de 0 a 100
/*
const numerosPares = [];
 
for (let i = 0; i <= 100; i += 2) {
  numerosPares.push(i);
}
 
console.log(numerosPares);
*/