/*
.slice() --> divide o array
.splice() --> remove e adiciona elementos
.concat() --> concatenação de arrays


includes() --> retorna true or false dependendo se o valor passado como parametro está presente ou não no array.
indexOf() --> retorna a posição no array do valor passado como parametro
 ussamos esses dois valores acima para verificar um elemento na lista, obter sua posição e seu valor em outra lista.

 for --> é constituido de tres expressoes: criação da variavel de controle, consiçãqo de execução e modificação da variavel de controle.a

 for of --> é diferente de for e é utilizado para percorrer todos os elementos de um array, do inicio ao Fim.



EXPLICAÇÃO FOR

 const lista = [1, 2, 3, 4, 5];
 
for (let indice = 0; indice < lista.length; indice++) {
 console.log(lista[indice]); 
}

Dentro da expressão temos:

uma variável contadora, que é criada antes do início do laço (let indice);
uma expressão de teste (indice < lista.length), que é executada antes de cada iteração e que verifica se o código dentro do bloco {} deve ou não ser executado;
por último, uma expressão que é executada ao final de cada laço, normalmente um incremento (++) ou decremento (--) da variável contadora.

const lista = [1, 2, 3, 4, 5];
 
for (let i = 0, j = 0; i < lista.length; i++, j++) {
 console.log(lista[i] + j); 
}
 
//1
//3
//5
//7
//9




FOR.....OF

const lista = [1, 2, 3, 4, 5];
let soma = 0;
 
for (let elemento of lista) {
 soma += elemento;
}
 
console.log(soma) //15

O for…of pode ser executado utilizando qualquer tipo de iterável, além de arrays.

Inicialmente, o for…of se parece bastante com o for: temos a declaração de uma variável (let elemento) seguida da palavra-chave of e um identificador do iterável que será percorrido (no caso acima é um array mesmo, lista).

A diferença principal e mais visível entre o for e o for…of é que o anterior dá muito mais controle sobre de que forma o laço de repetição ocorre

FOR --> é possivel manipular de forma mais fina todas as condicionais 
FOR...OF --> as condições são mais fixas, é mais prático e os laços de repetição são mais simplificados.


forEach() 

é um metodo do objeto array --> função foi desenvolvida para trabalhar apenas com esse tipo de dado - no caso, com arrays.

tem aboradagem funcional de funções callback 

const lista = [1, 2, 3, 4, 5];
let soma = 0;
 
lista.forEach(numero => soma += numero);
console.log(soma) //15

O mesmo código também poderia ser escrito da seguinte forma, um pouco mais extensa porém mais legível:

lista.forEach(numero => {
 soma += numero
});

utilizando a palavra-chave function ao invés de arrow functions; essa forma de escrita não é usual, pois quando usamos funções callback o padrão adotado é o de arrow functions, mas serve para o propósito de legibilidade:

lista.forEach(function (numero) {
 soma += numero
});

Não retorna valor. Sempre retorna undefined.

Não permite interrupção. Não aceita break, continue ou return (para sair do laço).

Percorre do primeiro ao último elemento, sempre na ordem do array.

O forEach() também não pode ser utilizado com qualquer iterável, apenas com arrays 



forEach() para trabalhar com arrays da forma mais corriqueira - percorrendo do primeiro ao último elemento, sem alterar a condição de parada, e também para manter a coesão do estilo quando em conjunto com outros métodos de array como map, filter e etc;

for…of em caso de iteráveis (dicionários, conjuntos e outras estruturas de dados) ou de arrays quando for necessário o uso de programação assíncrona e/ou dar condições de saída do laço (por exemplo, com o uso de break);

for para casos em que seja necessário manipular de forma mais fina as fases do laço (condição inicial, condição de parada e incremento).



métodos de array e laços de repetição para acessar e alterar strings:

const nome = "Alura";
let nomeMaiusculas = "";
 
for (let i = 0; i < nome.length; i++) {
 nomeMaiusculas += nome[i].toUpperCase()
}
console.log(nomeMaiusculas) //ALURA

E

const nomedoCurso = "Fundamentos de JS";
const nomeDaPlataforma = " Alura"
 
const nomeCompleto = nomedoCurso.concat(nomeDaPlataforma)
console.log(nomeCompleto)  //Fundamentos de JS Alura

COMO USAR O FOREACH:

forEach recebe uma função callback que será executada para cada item do array

****formas de usar funções callback
podemos utilizar funções anônimas (como arrow functions) diretamente como funções callback, ou então criar funções de forma externa e utiliza-las no parâmetro.

*****como usar o map
map tambem aceita funções callback como o foreach
é adequado para manipular elementos no array e armazenálos automaticamente um novo array, sem mexer no original.

******** COMO USAR O FILTER E O REDUCE
filter para criar um array filtrado a partir de um existente;

reduce para reduzir valores de um array a um só;


***** CLONAR ARRAYS COM O SPREAD OPERATOR...
o spread operator para espalhar todos os valores de um array em um novo, realizando uma clonagem com sucesso

***** ESTRUTURA SET
cria um set a partir de um array existente a fim de remover todas as duplicatas e depois usamos o spread operator para converter o set de volta para um array

