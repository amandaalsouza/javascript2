const notas = [10, 6.5, 8, 7.5];

let somaDasNotas = 0;

// notas.forEach(function (nota) { // o parametro é uma função que é chamada devolta quando executamos o foreach
//     somaDasNotas += nota;
// })

notas.forEach(somaNotas);

function somaNotas(nota) {
    somaDasNotas += nota;
}

const media = somaDasNotas / notas.length;

console.log(`a média das notas é ${media}`)