/* 

    ForEach(item, index, array)

    item) - Dados/Informações contidos na posição atual do Array (esse é obrigatorio ter)
    index) - Numero da posição. sempre começando em 0 (esse é opcional, depende do que vc quer fazer)
    array) - Retorna o array completo (esse é opcional, depende do que vc quer fazer)

*/

const users = [
    { name: 'Matheus', age: 17, contact: '(19) 99999-9999'},
    { name: 'Henrique', age: 18, contact: '(19) 88888-8888'},
    { name: 'Ellie', age: 16, contact: '(19) 77777-7777'},

]

users.forEach(function(item, index, array){ // o parametro dentro do function(ITEM, INDEX, ARRAY), imagine que é tipo como se tivesse criando uma variavel,claro que ali n vai ter o let nem o const na frente, e sempre oque tive na primeira posição vai ser o item, segunda posição oque vai ocupar é o index e a 3 posição a mesma coisa
    //console.log(item)
    //console.log(index) eu deixei comentado o console log para ficar mais facil de ver o resultado do forEach
    //console.log(array)

    //Desafio (se eu quiser descobrir qual cliente é menor de idade)
    if(item.age < 18){
        console.log(`O cliente ${item.name}, Posição ${index}, é menor de idade`)
    } 
})

/* 
    oque eu entendi nesse cenario foi que o forEach fica no loop até acabar o array, por isso no console ele roda até dar as informações que to pedindo,
    no caso seria os itens, tipo { name: 'Matheus', age: 17, contact: '(19) 99999-9999'}, o index seria literalmente o numero da posição e o array 
    mostra literalmente o array completo. 
    vc geralmente usa mais o item e o index
*/