/* CASO 1.
Checando se pode acessar uma área, Condições:
maiorIdade && temAssinatura

let maiorIdade = false //a pessoa tem 18 anos
let temAssinatura = false // a pessoa tem assinatura

let podeAcessar = (maiorIdade == true) && (temAssinatura == true)
console.log ("Você pode acessar uma área exclusiva? ", podeAcessar) */


/* CASO 2
Checando se ode comprar bebida alcoólica 

let maiorIdade2 = false
let docValido = true

let podeBeber = (maiorIdade2 == true) && (docValido == true)
console.log ("Você pode comprar bebidas alcoólicas? ", podeBeber) */


/* CASO 3.

let valorCompra = 300
let clienteVIP = false
let podeUsarCupom = (valorCompra > 100) || (clienteVIP == true)
console.log ("Pode usar cupom? ", podeUsarCupom) */


/* CASO 4.

let pessoaDeIdade = false
let temDeficiencia = false

let podeEstacionar = (pessoaDeIdade == true) || (temDeficiencia == true)
console.log ("Pode estacionar na vaga exclusiva? ", podeEstacionar) */


/* CASO 5 

let temControle = true
let temConsole = true 

let podeJogar = (temControle == true) || (temConsole == true)
console.log ("Pode jogar videogame? ", podeJogar) */

/* CASO 6

let estaLogado = true
let temPermissaoAdm = false
let temAcesso = ( estaLogado == true) && (temPermissaoAdm == true)
console.log ("Tem acesso a área restrita? ", temAcesso)  */

// CASO 7

let tem18 = false
let temAutorização = true
let podeAssistir = (tem18 == true) || (temAutorização == true)
console.log("Você pode assistir o filme? ", podeAssistir)