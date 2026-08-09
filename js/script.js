let alunos = [];

for (let i = 0; i < 5; i++) {
    let nome = prompt(`Digite o nome do ${i + 1}º aluno:`);
    let nota = Number(prompt(`Digite a nota de ${nome} (0 a 10):`));

    alunos.push({
        nome: nome,
        nota: nota
    });
}

let opcao;

do {

    opcao = Number(prompt(
        "===== MENU =====\n" +
        "1 - Listar todos os alunos\n" +
        "2 - Mostrar aprovados\n" +
        "3 - Mostrar reprovados\n" +
        "4 - Procurar aluno pelo nome\n" +
        "5 - Encerrar"
    ));

    switch (opcao) {

        case 1:

            let lista = "=== TODOS OS ALUNOS ===\n\n";

            for (let i = 0; i < alunos.length; i++) {
                lista += `${alunos[i].nome} - ${alunos[i].nota}\n`;
            }

            alert(lista);

            break;

        case 2:

            let aprovados = "=== APROVADOS ===\n\n";

            for (let i = 0; i < alunos.length; i++) {

                if (alunos[i].nota >= 7) {
                    aprovados += `${alunos[i].nome} - ${alunos[i].nota}\n`;
                }

            }

            alert(aprovados);

            break;

        case 3:

            let reprovados = "=== REPROVADOS ===\n\n";

            for (let i = 0; i < alunos.length; i++) {

                if (alunos[i].nota >= 7) {

                } else {
                    reprovados += `${alunos[i].nome} - ${alunos[i].nota}\n`;
                }

            }

            alert(reprovados);

            break;

        case 4:

            let busca = prompt("Digite o nome do aluno:");
            let encontrado = false;

            for (let i = 0; i < alunos.length; i++) {

                if (alunos[i].nome.toLowerCase() === busca.toLowerCase()) {

                    encontrado = true;

                    let situacao = "";

                    switch (true) {

                        case alunos[i].nota >= 7:
                            situacao = "Aprovado";
                            break;

                        default:
                            situacao = "Reprovado";

                    }

                    alert(
                        "Aluno encontrado!\n\n" +
                        "Nome: " + alunos[i].nome + "\n" +
                        "Nota: " + alunos[i].nota + "\n" +
                        "Situação: " + situacao
                    );

                }

            }

            if (!encontrado) {
                alert("Aluno não encontrado.");
            }

            break;

        case 5:

            alert("Sistema encerrado.");

            break;

        default:

            alert("Opção inválida.");

    }

} while (opcao !== 5);