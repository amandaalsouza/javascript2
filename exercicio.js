// exemplos de array
/*
const arrayNumero = [50, 60, 20];
const arrayString = ['banana', 'Amanda', 'Stella'];

console.log(arrayString[2]);
console.log(arrayNumero[0]);
*/
/*
//array com 1 elemento
const numero = [5];

//array com 3 elementos
const nums = [50, 30, 45];
*/
/*
const arrayVazia = [,,,];
console.log(arrayVazia.length)
arrayVazia.push(50)
console.log(arrayVazia)
console.log(arrayVazia.length)
*/
/*
const lista = [7, 13, 'JavaScript', 'Alura', true];
lista.push(false);
console.log(lista.length);
*/
/*

const jantarDeHoje = ['burguer', 'hot dog', 'pizza'];

jantarDeHoje.pop();// esse tirou a pizza
jantarDeHoje.pop();// esse tirou o hot dog --> ou seja ele sempre tira o ultimo item do array

jantarDeHoje.push('ovo frito');
jantarDeHoje.push('salada');
jantarDeHoje.push('maçã');

console.log(jantarDeHoje);
*/

/*
1 - Um array esparso é um tipo de array no qual a maioria dos elementos 
tem valores indefinidos. Crie um array esparso e atribua valores a alguns
 elementos do array (por exemplo, defina valores nos índices 1, 3 e 7).
 Imprima no console o array e também a informação de comprimento do array.
 

 //criando um array esparso
 const arrayEsparso = [];

 //atribuindo valores a alhuns elementos do array
 arrayEsparso[1] = 'Elemento 1';
 arrayEsparso[3] = 'Elemento 3';
 arrayEsparso[7] = 'Elemento 7';

 //imprimindo os resultados
 console.log(arrayEsparso);
 console.log(arrayEsparso.length);

 */

 /*
 2 - Crie um programa em Node.js que inicie com um array cinco elementos
 e atribua um novo valor para a primeira posição (índice 0) desse array.
 Em seguida, exiba o array antes e depois da alteração.
 
//inicializando o array com cinco elementos
let meuArray = [10, 20, 30, 40, 50];

//exibindo o array antes da alteração
console.log('Array antes da alteração: ', meuArray);

//atribuindo um novo valor para a primeira posição (índice 0) do array
meuArray[0] = 5;

//exibindo o array depois da alteração
console.log('Array depois da alteração: ', meuArray);
*/

 /*
 3 - Crie um array vazio chamado meuArray e adicione 3 números inteiros
 de sua escolha utilizando o método push(). Imprima no console os itens 
 presentes no array para verificar se os números foram adicionados. 
 Em seguida, substitua o primeiro elemento do array (índice 0) pelo dobro
 do seu valor atual. Imprima no console o array atualizado para verificar
 a mudança.

const meuArray = []; // criano um array vazio
meuArray.push(5); //adicionando números ao array
meuArray.push(10);
meuArray.push(15);

//exibição dos itens
console.log('Itens no array meuArray: ', meuArray);

//atualização dos itens
//Dobrando o valor do primeiro elemento
meuArray[0] = meuArray[0] * 2;

//mesma operação utiizando o operador *=
//meuarray[0] *= 2;
console.log('Array após a atualização do primeiro elemento: ', meuArray);
*/

 /*
 4 - Desenvolva um programa em Node.js que crie um array vazio e atribua
 valores a ele utilizando o método push(). Adicione três números inteiros
 ao array e, em seguida, exiba o array resultante.


//criando um array vazio
let meuArray = [];

//atribuindo valores ao array usaqndo método .push
meuArray.push(10);
meuArray.push(20);
meuArray.push(30);

//edibindo o array resultante
console.log('Array resultante: ', meuArray);
*/

/*
5 - Desenvolva um programa em Node.js que simule uma clínica veterinária.
crie um array vazio chamado clinica que representará a fila de animais na
clínica. Em um primeiro momento, simule a chegada de três animais 
diferentes e exiba a lista de animais no console. Após a exibição, remova
os animais da lista um por vez e, por fim, exiba no console o estado 
final da lista.


// criando um array vazio para representar a fila de animais na clinica
const clinica = [];

//chegada de animais na clinica
clinica.push('cachorro');
clinica.push('gato');
clinica.push('coelho');

//exibindo a fila de animais na clinica após a chegada
console.log('Fila de animais após a chegada: ', clinica);

//removendo cada animal da lista
clinica.pop();
clinica.pop();
clinica.pop();

//exibindo o estado final da lista
console.log('Fila de animais aguardando: ', clinica);
*/
/*
const funcionarios = [
  ["Ana", "Juliana", "Leonardo"],
  [30, 35, 28]
];

console.log(`${funcionarios[0][2]} tem ${funcionarios[1][2]} anos`)
*/


/*1 - Crie uma função que receba dois arrays e os concatene em um único array.

function juntos(array1, array2) {
  return array1.concat(array2);
  
}

const array1 = [5, 10, 25, 30];
const array2 = [15, 20, 35, 40];

const uniao = juntos(array1, array2)

console.log(uniao);
*/

/* 2 - Crie um array chamado numeros contendo números de 1 a 10. Utilize o método slice para criar um novo array chamado parteNumeros que contenha apenas os números de índice 3 a 7 de numeros.


const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const parteNumeros = numeros.slice(3, 8);

console.log('parte dos números: ', parteNumeros);
*/

/* 3 - Dado o array frutas contendo frutas que desejamos comprar na feira:

const frutas = ['Maçã', 'Banana', 'Laranja', 'Limão', 'Abacaxi']

Utilize o método splice para remover as frutas no índice 2 e 3 e, em seguida, adicione as frutas 'Kiwi' e 'Pêssego' nesses mesmos índices.

const frutas = ['Maçã', 'Banana', 'Laranja', 'Limão', 'Abacaxi']
frutas.splice(2, 2, 'kiwi', 'Pêssego');

console.log(frutas);
*/

/* 4 - Crie dois arrays chamados menuPrincipal e menuDeSobremesas contendo opções do cardápio de um restaurante. Utilize o método concat para criar um novo array menuCompleto contendo todos os elementos de menuPrincipal seguidos pelos elementos de menuDeSobremesas.

const menuPrincipal = ['picanha', 'lasanha', 'macarrão', 'inhoque'];
const menuDeSobremesas = ['sorvete', 'brownie', 'picole', 'pudim'];

const menuCompleto = menuPrincipal.concat(menuDeSobremesas);

console.log('veja o menu completo: ', menuCompleto);

*/

/* 5 - Crie uma lista bidimensional com 3 linhas e 3 colunas, onde cada elemento seja uma matriz 3x3 com valores iniciando em 1 e aumentando em 1 a cada elemento.

Dicas:

comece com um array vazio, por exemplo const matriz = [] e adicione valores nele com push;
você pode resolver usando um for dentro de outro for.


let matriz = [];
let valorInicial = 1;

for (let i = 0; i < 3; i++) {
  let linha = [];
  for (let j = 0; j < 3; j++) {
    linha.push(valorInicial++);
  }
  matriz.push(linha);
}

console.log('Matriz de duas dimensões:');
//console.log(matriz);
matriz.forEach(row => console.log(row)); // visualização em linhas e colunas
*/

/* 6 - Acesse e imprima o elemento na segunda linha e terceira coluna da lista bidimensional matriz criada no exercício anterior.

let matriz = [];
let valorInicial = 1;

for (let i = 0; i < 3; i++) {
  let linha = [];
  for (let j = 0; j < 3; j++) {
    linha.push(valorInicial++);
  }
  matriz.push(linha);
}

console.log('Matriz de duas dimensões:');
matriz.forEach(row => console.log(row));


console.log('Elemento na segunda linha e terceira coluna:', matriz[1][2]);
*/

/* 7 - Adicione um novo elemento (por exemplo,15) na terceira linha e segunda coluna da lista bidimensional matriz criada anteriormente.

matriz[2][1] = 15;
console.log('Matriz após adição de elemento:', matriz);

*/


/*
1 - Escreva um código que utilize o loop for/of para iterar e imprimir cada elemento de um array.

function imprimeElementos(arr) {
  for (let elemento of arr){
    console.log(elemento);
  }
}

const meuArray = ['amanda',  'Rapahel', 'Stella'];
imprimeElementos(meuArray);
*/

/*
2 - Crie uma função que receba uma array e imprima no console o número do índice e o elemento.


const lista = ['banana', 'gatinho', 'brocolis'];

function imprimeIndiceElemento(arr) {
  for (let i =  0; i < arr.length; i++) {
    console.log(`índice ${i}, elemento ${arr[i]}`);
  } 
}

imprimeIndiceElemento(lista);

*/

/*
3 - Crie uma função que receba uma array de números inteiros e retorne a soma dos elementos.


const listaNumeros = [10, 11, 12, 10, 11, 12, 10, 11, 12, 10, 11, 12];

function soma(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

console.log(soma(listaNumeros));
*/


/*
4 - Crie uma função que receba uma array de números inteiros e retorne o menor valor e o maior valor da array, no seguinte formato: 'o menor número é X e o maior número é Y'.


const arrMenoresMaiores = [ 5, 37, 18, 59, 12, -5];

function imprimeMaiorEMenor(arr) {
  let maior = 0;
  let menor = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > maior) {
      maior = arr[i]
    }
    if (arr[i] < menor) {
      menor = arr[i]
    }
  }

  return `o maior número é ${maior} e o menor número é ${menor}`;

}

console.log(imprimeMaiorEMenor(arrMenoresMaiores));
*/

/*
5 - Crie um programa que utilize um laço for para percorrer uma array const numeros = [3, 8, 12, 5, 6, 10, 7, 2, 9, 14] e exibir no console apenas os números pares contidos nesse array.


const numeros = [3, 8, 12, 5, 6, 10, 7, 2, 9, 14];
console.log('Números pares do array:');

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    console.log(numeros[i]);
  } 
}
*/


/*
6 - Crie um programa que calcule a média dos números presentes em um array utilizando um loop for.

const numeros = [10, 8, 6, 9, 7, 5];
let soma = 0;

for (let i = 0; i < numeros.length; i++) {
  soma += numeros[i];
}

const media = soma / numeros.length;
console.log('array:', numeros);
console.log('média dos números:', media);

*/








/*
const listaProdutos = ['pôster A4', 'pôster A5', 'camiseta lisa', 'camiseta estampada', 'pin de metal', 'cartela de adesivos'];

const listaAtualizada = listaProdutos.forEach((produto) => {
 return `${produto} - unidade`;
})

console.log(listaAtualizada);//undefined


const listaProdutos2 = ['pôster A4', 'pôster A5', 'camiseta lisa', 'camiseta estampada', 'pin de metal', 'cartela de adesivos'];

const listaAtualizada2 = listaProdutos2.map((produto2) => {
 return `${produto2} - unidade`;
})

console.log(listaAtualizada2);

explicação do codigo acima:
Enquanto o método forEach não retorna nenhum tipo de dados, o método map() sempre retorna um array. Caso a função callback não tenha nenhum dado de retorno, ainda assim o resultado de map() será um array vazio. Por isso qualquer tentativa de retornar resultados de forEach e armazená-los em variáveis vai resultar em undefined.
*/







/*
const numeros = [2, 4, 6, 8];
let soma = 0;

numeros.forEach(numero => {
    soma += numero;
});

console.log("A soma dos números é:", soma); //A soma dos números é: 20

explicação do código acima:
O código utiliza o método forEach para iterar sobre os elementos do array numeros e acumular a soma dos valores desses números na variável soma. No final, exibe a soma total dos números no console.
*/






/*
1 - Utilize o método forEach para imprimir cada elemento de um array juntamente com seu índice.

let array = ['banana', 'uva', 'morango', 'manga'];

array.forEach(element => {
  console.log(element);
});
*/

/*
2 - Crie uma função chamada executaOperacaoEmArray que recebe dois parâmetros: um array e uma função de callback que executa alguma operação matemática. Essa função deve iterar por cada elemento do array e aplicar a função de callback em cada um dos elementos, imprimindo o resultado da operação no console.

function executaOperacaoEmArray( array, callback) {
  return array.map(callback);
}

function dobro(num) {
  return num * 2;  
}

const numeros = [1, 4, 8];
const dobroNumeros = executaOperacaoEmArray(numeros, dobro);

console.log(dobroNumeros);
*/

/*
3 - Você recebeu um array numeros contendo valores numéricos. Crie um programa que verifique se um número específico está presente nesse array. Se estiver, o programa deve retornar a posição (índice) desse número. Caso contrário, se o número não estiver presente, o programa deve retornar "-1".


const numeros = [10, 20, 30, 40, 50];
const numeroProcurado = 10;
let posicao = -1;

for(let i = 0; i < numeros.length; i++) {
  if (numeros[i] === numeroProcurado) {
    posicao = i;
    break;
  }
}

console.log(`Posição do número ${numeroProcurado}: ${posicao}`);
*/

/*
4 - Você recebeu dois arrays de nomes contendo os alunos da Turma A e da Turma B.


Utilize o método concat() para unir os arrays das turmas A e B em um único array chamado todasAsTurmas. Depois, utilize o método find() para buscar um aluno específico pelo nome no array todosAlunos. Exiba no console uma mensagem informando o nome do aluno procurado; caso não exista na lista, retorne uma mensagem de aviso, por exemplo Aluno não encontrado.

const nomesTurmaA = [
  'João Silva',
  'Maria Santos',
  'Pedro Almeida'
];

const nomesTurmaB = [
  'Carlos Oliveira',
  'Ana Souza',
  'Lucas Fernandes'
];

const todosAlunos = nomesTurmaA.concat(nomesTurmaB);
const alunoProcurado = todosAlunos.find(nome => nome === 'Ana Souza');

if (alunoProcurado) {
  console.log('Aluno encontrado:', alunoProcurado);
} else {
  console.log('Aluno não encontrado');
}
*/


/*
5 - Considere um array de números inteiros.

const numeros = [6, 9, 12, 15, 18, 21];

Utilize o método forEach() para multiplicar cada elemento do array por 3 e exibir no console o resultado de cada multiplicação. Depois, utilize o método findIndex() para encontrar o índice do número 18 no array original.


const numeros = [6, 9, 12, 15, 18, 21];

console.log('Elementos do array multiplicados por 3:');

numeros.forEach(numero => {
  const resultado = numero * 3;
  console.log(resultado);
});

const indiceDoNumero18 = numeros.findIndex(numero => numero === 18);

if (indiceDoNumero18 !== -1) {
  console.log(`O número 18 está no indice ${indiceDoNumero18}.`);  
} else {
  console.log('O número 18 não está presente no array.');
}

*/



/// MODO REDUCE
/*
const numeros = [43, 50, 65, 12];

const soma = numeros.reduce((acumulador, atual) => atual + acumulador, 0)

console.log(soma);*/

/* metodo reduce trabalha com dois parâmetros, o 1º --> função callback é obrigatório para retornar o calculo.
2º --> é um número que representa o valor inicial do acumulador (no caso, 0)

função calback foi escrita dentro do reduce(), ele tambem recebe dois parametros, ambos obrigatórios: o valor acumulado e o valor atual

a função callback foi escerita na forma de arrow function ou seja quando só temos uma linha de instrução dentro da função (atual+acumulado) não precisa usar chaves e nem palavra chave return.

se houver necessidade de mais uma linha de instrução logo as chaves {} e o return voltam a ser necessários.*/
/*
const numeros = [20, 35, 50, 60, 85, 94, 22, 154];

const soma = numeros.reduce(function (acumulador, atual){
  return atual + acumulador
}, 0);
*/

// o primeiro parametro, uma função e o segundo um número

//outra forma de reescrever seria escrevendo a função callback fora do reduce()
/*
const numeros = [20, 35, 50, 60, 85, 94, 22, 154];

function operacaoNumerica(acumulador, atual) {        
  return atual + acumulador;
}

const soma = numeros.reduce(operacaoNumerica, 0);

console.log(soma);
*/

/*
1 - Faça uma função que aceite vários arrays como argumentos e retorne um único array contendo todos os elementos dos arrays fornecidos, utilizando Spread Operator.


Dica: é possível usar o spread operator diretamente em um parâmetro de função para "espalhar" seu conteúdo, por exemplo function funcaoExemplo(...params).


function concatArrays(...arrays) {
    return [].concat(...arrays); // operador spread para concatenar os arrays
}

const arr1 = [1, 2];
const arr2 = [3, 4];
const arr3 = [5, 6];

const arraysConcatenados = concatArrays(arr1, arr2, arr3);
console.log(arraysConcatenados); 
*/

/*
2 - Crie um array de números chamado valores. Depois,escreva um programa que some todos os elementos deste array utilizando o método reduce.


const valores = [10, 20, 30, 40, 50];
const soma = valores.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0 );

console.log('A soma dos Valores é:', soma);
*/

/*
3 - Considere duas listas de cores:

const coresLista1 = ['Vermelho', 'Verde', 'Azul', 'Amarelo', 'Vermelho']

const coresLista2 = ['Laranja', 'Verde', 'Roxo', 'Azul']

Crie um programa que una essas duas listas, removendo cores duplicadas e exiba a lista final.


const coresLista1 = ['Vermelho', 'Verde', 'Azul', 'Amarelo', 'Vermelho'];

const coresLista2 = ['Laranja', 'Verde', 'Roxo', 'Azul'];

const coresUnicas = [... new Set([...coresLista1, ...coresLista2])];

console.log('Cores sem repetir:', coresUnicas);
*/

/*
4 - Escreva uma função que receba um array de números e retorne um array contendo apenas os números pares.


function filtraNumerosPares(arr) {
  return arr.filter(num => num % 2 === 0);//filtra apenas números pares
}

const numArray = [1, 2, 3, 4, 5, 6];
const listaNumerosPares = filtraNumerosPares(numArray);

console.log(listaNumerosPares);
*/

/*
5 - Crie uma função que filtre os números de um array que são múltiplos de 3 e maiores que 5.


const listaNumeros = [3, 6, 9, 4, 12, 2, 7];

function filtraNumeros(arr) {
  return arr.filter(num => num % 3 === 0 && num > 5);// filtra números múltiplos de 3 e maiores que 5
}

const numerosFiltrados = filtraNumeros(listaNumeros);

console.log(numerosFiltrados);
*/

/*
6 - Crie uma função que receba um array de números e retorne a soma de todos os elementos.


function somaElementosDoArray(arr) {
  return arr.reduce((acumulador, atual) => acumulador + atual, 0); //soma os elementos do array
}

const listaNumeros = [1, 2 , 3, 4, 5];

const somaTotal = somaElementosDoArray(listaNumeros);
console.log(somaTotal);
*/