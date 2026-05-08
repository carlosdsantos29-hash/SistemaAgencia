// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
function adicionarAgencia() {

    const codigo = document.getElementById("codigo").value;
    const descricao = document.getElementById("descricao").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;

    if (!codigo || !descricao || !cidade || !estado) {

        alert("Preencha todos os campos!");
        return;
    }

    const tabela = document.getElementById("tabelaAgencias");

    const linha = tabela.insertRow();

    linha.insertCell(0).innerText = codigo;
    linha.insertCell(1).innerText = descricao;
    linha.insertCell(2).innerText = cidade;
    linha.insertCell(3).innerText = estado;

    const cellAcao = linha.insertCell(4);

    const btnExcluir = document.createElement("button");

    btnExcluir.innerText = "Excluir";
    btnExcluir.className = "btn-delete";

    btnExcluir.onclick = function () {

        tabela.deleteRow(linha.rowIndex - 1);
    };

    cellAcao.appendChild(btnExcluir);

    limparCampos();
}

function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
}

//FUNCIONARIO JS

function adicionarFuncionario() {

    const codigo = document.getElementById("codigo").value;
    const nome = document.getElementById("nome").value;
    const sexo = document.getElementById("sexo").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;
    const funcao = document.getElementById("funcao").value;

    if (!codigo || !nome || !sexo || !cidade || !estado || !funcao) {

        alert("Preencha todos os campos!");
        return;
    }

    const tabela = document.getElementById("tabelaFuncionarios");

    const linha = tabela.insertRow();

    linha.insertCell(0).innerText = codigo;
    linha.insertCell(1).innerText = nome;
    linha.insertCell(2).innerText = sexo;
    linha.insertCell(3).innerText = cidade;
    linha.insertCell(4).innerText = estado;
    linha.insertCell(5).innerText = funcao;

    const cellAcao = linha.insertCell(6);

    const btnExcluir = document.createElement("button");

    btnExcluir.innerText = "Excluir";
    btnExcluir.className = "btn-delete";

    btnExcluir.onclick = function () {

        tabela.deleteRow(linha.rowIndex - 1);
    };

    cellAcao.appendChild(btnExcluir);

    limparCampos();
}

function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("funcao").value = "";
}

//CARTEIRA JS

function adicionarCarteira() {

    const codigo = document.getElementById("codigo").value;
    const nome = document.getElementById("nome").value;
    const ativa = document.getElementById("ativa").value;

    if (!codigo || !nome || !ativa) {

        alert("Preencha todos os campos!");
        return;
    }

    const tabela = document.getElementById("tabelaCarteiras");

    const linha = tabela.insertRow();

    linha.insertCell(0).innerText = codigo;
    linha.insertCell(1).innerText = nome;
    linha.insertCell(2).innerText = ativa;

    const cellAcao = linha.insertCell(3);

    const btnExcluir = document.createElement("button");

    btnExcluir.innerText = "Excluir";
    btnExcluir.className = "btn-delete";

    btnExcluir.onclick = function () {

        tabela.deleteRow(linha.rowIndex - 1);
    };

    cellAcao.appendChild(btnExcluir);

    limparCampos();
}

function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("ativa").value = "";
}