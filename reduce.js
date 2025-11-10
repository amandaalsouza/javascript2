/*
const salaJs = [7, 8, 8, 7, 10, 6.5, 4, 10, 7];
const salaJava = [6, 5, 8, 9, 5, 6];
const salaPython = [7, 3.5, 8, 9.5];


//reduce é função callback chamaremos uma função dentro da função
function calculaMedia(listaDeNotas) {
    // const somaDasNotas = listaDeNotas.reduce((acumulador, nota) => {
    //     return acumulador + nota;
    // }, 0); --> forma completa de fazer a função

    const somaDasNotas = listaDeNotas.reduce((acumulador, nota) => acumulador + nota, 0); // mesma funcionalidade da função acima mas de forma mais reduzida.

    const media = somaDasNotas / listaDeNotas.length;
    return media;
}

console.log(calculaMedia(salaJs));
console.log(calculaMedia(salaJava));
console.log(calculaMedia(salaPython));
//                          1º parametro / 2º parametro
//parametros do reduce --> (acumulador,  elemento que sera inteirado no momento,)
// o reduce reduz os elementos de um array em um só

*/

const numeros = [1, 2, 3, 4, 5];

const soma = numeros.reduce((acumulador, valorAtual) => {
    return acumulador + valorAtual;
}, 0);

console.log("A soma dos números é:", soma);