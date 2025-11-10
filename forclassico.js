/*const notas = [10, 8.5, 5, 6.5, 8, 7.5];

//for serve para fazer laços de repetição

//primeira expressão(let indice = 0;): é executada apenas uma vez
//segunda expressão (indice < notas.length;): condição de execução --> o lopping ira continuar repetindo enquanto for verdadeiro.
// terceira expressão(indice++): executada sempre ao final do bloco
for (let indice = 0; indice < notas.length; indice++){
    console.log(indice, notas[indice]);
}

//para usar o for deve-se deixar claro qual a condição de execução do loop, caso não faça isso o programa não sabe quando parar, podendo travar o programa.

//exemplo de for qu eimprimi númeroa de 0 a 10 
for (let numeros = 0; numeros <= 10; numeros++) {
    console.log(numeros);
}
*/
// for é usado para percorrer arrays e executar blocos de código para cada elemento
//  condição de execução (indice <= 10)
//variavel --> indice, faz controle do loop em 0 e ao fim de cada ciclo do loop, é aumentada em 1 (indice++ faz essa adição), depois de imprimir o número 10 no terminal, a comparação indice <= 10 se torna false e isso encerra o loop.
//loop infinito poe acontecer de alguma expressão seja passada de forma incorreta ou esteja faltando alguma informação
//EXEMPLO
// não execute este código! 
/*for (let indice = 0; indice <= 10; ) {
  console.log(indice);
}*/
/*
// não execute este código!
for (let indice = 0; ; indice++) {
  console.log(indice);
*/
/*
// não execute este código!
for (let indice = 0; indice < 10; indice++) {
  indice--;
  console.log(indice);
}
  */
 //OS TRES ULTIMOS CODIGOS SÃO EXEMPLOS DE LOOPS INFINITOS NÃO TESTA-LOS
 //CTRL+C 

 const nota = [10, 6.5, 8, 7.5];

 let somaDaNota = 0;

 for (let i = 0; i < nota.length; i++) {
  somaDaNota += nota[i];//soma +=
 }

 const total = somaDaNota / nota.length;
 console.log(`a média das notas é ${total}`);
