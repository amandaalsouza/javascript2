const listaEstudantes = ['João', 'Ana', 'Caio', 'Lara', 'Marjorie', 'Leo'];

listaEstudantes.splice(1, 2, 'Rodrigo')// numero 1 inicio e o numero 2 indica a quantidade de elemento e não a posição no array
//no caso acima 1 é o inicio/ 2 quantidade de itens que sera retirado e o 'Rodrigo' é o item que sera adicionado.

//listaEstudantes.push('Rodrigo'); --> pode ser feito a adição dessa forma mas o splice tambem adiciona item

console.log(listaEstudantes);

//DESAFIO
animaisDoAquario = ['baleia', 'polvo', 'golfinho', 'tubarão'];

animaisDoAquario.splice(1, 0, 'sardinha');
animaisDoAquario.splice(3, 2, 'atum');

console.log(animaisDoAquario);