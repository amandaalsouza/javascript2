const listaEstudantes = ['Joao', 'Juliana', 'Ana', 'Caio', 'Lara', 'Marjorie', 'Guilherme', 'Aline', 'Fabiana', 'Andre', 'Carlos', 'Paulo', 'Bia', 'Vivian','Isabela', 'Vinicius', 'Renan', 'Renata', 'Daisy', 'Camilo'];//alt+z faz quebra de linha

const sala1 = listaEstudantes.slice(0, listaEstudantes.length/2);
//                         0 --> parametro de inicio / listaEstudantes.lengh/2 --> fim do prametro

const sala2 = listaEstudantes.slice(listaEstudantes.length/2);

console.log(sala1);
console.log(sala2);