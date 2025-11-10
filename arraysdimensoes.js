const notas1 = [10, 6.5, 8, 7.5];
const notas2 = [9, 6, 6];
const notas3 = [8.5, 9.5];

const notasGerais = [notas1, notas2, notas3];

let media = 0;

for (let i = 0; i < notasGerais.length; i++) { //primeiro for será executado 3x i=0; i=1; i=2
    for (let j = 0; j < notasGerais[i].length; j++) {// segundo for cada notasGerais[i] é um array, o codigo dentro do segundo array vai acumular valor
        media += notasGerais[i][j] / notasGerais[i].length;
    }
}

media = media/notasGerais.length;

console.log(media);
