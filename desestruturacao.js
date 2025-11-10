const alunos = ['João', 'Juliana', 'Caio', 'Ana'];
const media = [10, 8, 7.5, 9];

//              [0]    ,  [1]
const lista = [alunos , media];

function exibeNomeENota(aluno) {
    if (lista[0].includes(aluno)) {
        const [alunos, media] = lista; //desestruturação --> desestrutura o array transformando em uma nova variável
        const indice = alunos.indexOf(aluno);
        const mediaAluno = media[indice];
        console.log(`${aluno} tem a média ${mediaAluno}`);
    } else {
        console.log('Estudante não existe na lista');
    }
}

exibeNomeENota('Juliana');
exibeNomeENota('Amanda');