let nomeProduto = "Caderno Universitário 200 Folhas"; 
let marcaCaneta = "BIC Cristal Azul";               
let precoCaderno = 24.90;                           
let quantidadeEstoque = 150;                        
let emPromocao = true;                              
let lojaAberta = false;                            


let quantidadeCompra = 3;
let desconto = 5.00;
let valorTotal = (precoCaderno * quantidadeCompra) - desconto;


let statusPromo = "";
if (emPromocao === true) {
    statusPromo = "SIM (Desconto aplicado!)";
} else {
    statusPromo = "NÃO";
}

let statusLoja = "";
if (lojaAberta === true) {
    statusLoja = "Aberta para retirada";
} else {
    statusLoja = "Fechada no momento";
}


console.log("=== ETIQUETA DA PAPELARIA ===");
console.log(`Produto: ${nomeProduto} \nBrinde: ${marcaCaneta} \nPreço Unitário: R$ ${precoCaderno.toFixed(2)} \nEstoque atual: ${quantidadeEstoque} unidades \nEm promoção: ${statusPromo} \nStatus da loja: ${statusLoja} \nTotal (${quantidadeCompra} un. com desconto): R$ ${valorTotal.toFixed(2)}`);


let listaProdutos = [nomeProduto, marcaCaneta, "Borracha Branca", "Lápis Preto"];
console.log("Lista de itens:", listaProdutos);

let listaPapelaria = [
    "Caderno Universitário 200 Folhas",
    "BIC Cristal Azul",
    "Borracha Branca",
    "Lápis Preto HB",
    "Apontador com Depósito",
    "Marca-texto Amarelo"
];

console.log("Itens na lista:", listaPapelaria);