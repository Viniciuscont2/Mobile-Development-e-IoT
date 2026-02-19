"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const produtos = [
    {
        id: 1,
        nome: "Sansung A51",
        preco: 3500.0,
        categoria: "Eletrônicos",
        emEstoque: true,
    },
    {
        id: 2,
        nome: "Cabo tipo C",
        preco: 20.0,
        categoria: "Eletrônicos",
        emEstoque: false,
    },
    {
        id: 3,
        nome: "Bola",
        preco: 249.9,
        categoria: "Esportes",
        emEstoque: true,
    },
    {
        id: 4,
        nome: "Bolsa",
        preco: 189.9,
        categoria: "Acessórios",
        emEstoque: false,
    },
    {
        id: 5,
        nome: "Headset",
        preco: 229.9,
        categoria: "Eletrônicos",
        emEstoque: true,
    },
];
function exibirProduto(produto) {
    // Formata o preço no padrão brasileiro: R$ 5.999,00
    const precoFormatado = produto.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    // Define ícone e texto conforme disponibilidade
    const status = produto.emEstoque ? "✅ disponível" : "❌ indisponível";
    // Monta e retorna a string final
    return `[${produto.categoria}] ${produto.nome} - ${precoFormatado} ${status}`;
}
console.log("=== Catálogo de Produtos ===\n");
for (const produto of produtos) {
    console.log(exibirProduto(produto));
}
//# sourceMappingURL=index.js.map