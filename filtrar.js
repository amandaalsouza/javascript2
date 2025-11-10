const alunos = [ 'ana', 'marcos', 'maria', 'mauro'];
const medias = [7, 4.5, 8, 7.5];


/*filter tbm é callback dentro dele passamos outra função
const tamanhoNome = alunos.filter((aluno) => {
    return aluno.length < 4;
});

console.log(tamanhoNome);*/
// _ --> é usado como boa pratica quando não é necessario usar o primeiro parametro é uma forma de falar para pular um determinado parametro
const reprovados = alunos.filter((_, indice) => {
    return medias[indice] < 7;
});

console.log(reprovados);