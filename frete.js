const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o valor do produto:", (valorInput) => {
    const valorProduto = Number(valorInput);

    rl.question("Tipo de entrega (1 = Normal, 2 = Expressa):", (tipoInput) => {
        const tipo = tipoInput;

        let taxa = 0;
        let tipoEntrega = "";

        if (tipo === "1") {
            tipoEntrega = "NORMAL"

            if (valorProduto > 200) {
                taxa = 0; //frete grátis
            } else {
                taxa = 10;
            }
        } else if (tipo === "2") {
            tipoEntrega = "Expressa";
            taxa = 20;
        } else {
            console.log("Opção inválida!");
            rl.close();
            return;
        }

        const total = valorProduto + taxa;

        console.log("\n--- RESUMO ---");
        console.log("Produto: R$", valorProduto.toFixed(2));
        console.log("Entrega:", tipoEntrega);
        console.log("Taxa: R$", taxa.toFixed(2));
        console.log("Total: R$", total.toFixed(2));

        rl.close();
    });
});