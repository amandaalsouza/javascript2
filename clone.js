const notas = [7, 7, 8, 9];

const novaListaNotas = [... notas, 10];

// spread operator --> operador de esapalhamento
//novaListaNotas.push(10);

// let nota = 9.75;
// let novaNota = nota;

// nota = 10;

console.log(notas);
console.log(novaListaNotas);

/*
spread operator ... --> nao tem o mesmo comportamento com strings, números e booleanos
*/

//exemplo:

//o codigo abaixo ele faz uma atribuição por valor
let num1 = 10;
let num2 = num1;


num1 += 1;
num2 += 5;

console.log(`Num1 é ${num1} e Num2 é ${num2}`);

// o mesmo comportamento acontece quando trabalhamos com parametros de funções

let numeroOriginal = 10;

function alteraNumero(numero) {
    numero = 50;
    
    console.log(`numero do parametro é ${numero}, e o número original é ${numeroOriginal}`);
}

alteraNumero(numeroOriginal);

// na função acima foi feita uma copia de seu valor para ser usado como parametro numero dentro da função. dessa forma alterando o numero dentro da função numjeroOriginal permace inalterado



