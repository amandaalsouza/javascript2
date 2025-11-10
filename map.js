const notas = [10, 9.5, 8, 7, 6];

// const notasAtualizadas = notas.map(function (nota) {
//    return nota + 1; //ou nota++
// })

// const notasAtualizadas = notas.map((nota) => {
//    return nota + 1; //ou nota++
// })

const notasAtualizadas = notas.map((nota) => nota + 1 >= 10 ? 10 : nota + 1); 
//1 >= 10 ? 10 : nota + 1 --> esse codigo irá verificar se a nota é maior que 10 caso contrario soma 1
//tres maneiras diferentes de usar o map e dara o mesmo resultado
//nota + 1 >= 10 --> operador ternário ele verifica ou comparação e retorna true ou false 
// ? 10 --> se for true retorna 10 
// : nota + 1 --> se for false soma +1
// o map sempre retorna um array com resultados
// forEach é usado quando não precisamos de retorno quando precisamos de o resultado do nosso processamento seja capturado e guardado em outro array usamos o map.


console.log(notasAtualizadas);


