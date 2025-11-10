// Set() --> um código usado para deletar tudo o que se repete dentro do array

const nomes = ['Ana', 'Clara', 'Maria', 'Maria', 'João', 'João', 'João'];

// set parece um array mas não é um array se necessaário o transforme em array

//const nomesAtualizados = new Set(nomes);

const listaNomesAtualizados = [...new Set(nomes)]; //colocando os codigos comentados na mesma linha de forma que funcione do mesmo jeito.

listaNomesAtualizados.push('Juliana'); // fazendo da forma acima o set foi transformado em array podendo usar dessa forma todos os códigos que usamos normalmente em um array.

//console.log(nomesAtualizados);
console.log(listaNomesAtualizados);