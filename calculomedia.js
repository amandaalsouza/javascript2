// const nota1 = 10; --> para comentar tudo de forma rapida é ctrl+c
// const nota2 = 6.5;
// const nota3 = 8;
// const nota4 = 7.5;
//array é uma lista de elementos
// todo array é uma lista ordenada de valores enumerado que sempre começa no indice 0
//             0    1   2   3 --> indice (posiçao) = onde o elemento do array se encontra --> ordem que fica no array, e essa ordem serve para acessar o dado
const notas = [10, 6.5, 8, 7.5];//--> é um array

//para acessar os valores do array usa-se o nome que foi dado **NOTAS** com o [e aqui dentro o indice]

const media = (notas[0] + notas[1] + notas[2] + notas[3]) / notas.length;//--> aqui utilizamos o indice (posição} para acessar o dado

console.log(media);

/* length --> especifica o tamanho de um array (numero de elementos).
//exemplo      0   1   2   3
const nums = [50, 43, 12, 98];
console.log(nums.length) //4
*/

/*truthy ou falsy

valores falsy:
(0)--> numero zero
('')--> string vazia
NaN --> not a number --> operações matemáticas inválidas
null --> valor ou referncia nula
undefined --> variavel declarada nao em valor definido

valores truthy:

qualquer string com pelo menos um caractere
qualquer numero que não seja zero numeros negativos e decimais tambem
array --> mesmo vazio é truthy
objetos mesmo vazios.

exemplo de array truthy

const arrayVazio = [];
const arrayNaoVazio = [1, 2, 3];

console.log(Boolean(arrayVazio)); // Saída: true - Mesmo sendo um array vazio, é "truthy"
console.log(Boolean(arrayNaoVazio)); // Saída: true - Um array com elementos também é "truthy"

pode-se observar que mesmo vazio ambos arrays são considerados truthy quando usados em um
contexto booleano*/

/*
(9.999).toFixed(2); // toFixed é um método de Number que passa para um numero com duas casas decimais
'string'.toUpperCase(); // toUpperCase é um método de String que passa toda a string para caixa alta
[1, 2, 3].push(4); // push é um método de Array adiciona um elemento no final do array
*/

/* array --> lista ordenada de dados
elemento --> valores que um array guarda
indice --> identificador unico e numerico de cada elemento do array

.length --> indica a quantidade de elementos do array
.push() --> adiciona novo item no final da lista
.pop() --> remove o ultimo item da lista.*/
