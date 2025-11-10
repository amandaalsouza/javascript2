//criar um array dentro de outro array

const alunos = ['João', 'Juliana', 'Caio', 'Ana'];
const media = [10, 8, 7.5, 9];

//              [0]    ,  [1]
const lista = [alunos , media];

console.log(
// [0] --> é a lista alunos / [1] --> é a posição do nome que queremos usar
`a aluna da posição 1 da lista é: ${lista[0][1]}.
a nota dessa aluna é ${lista[1][1]}`
// [1] --> é a lista media / [1] --> é a posição da nota que queremos
);

console.log(lista[0]);

//desafio
const nomes = ["Ana", "Juliana", "Leonardo"];
const idades = [30, 35, 28];
const faculdade = [false, true, true];
 
const funcionarios = [nomes, idades, faculdade];