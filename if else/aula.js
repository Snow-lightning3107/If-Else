function salario(){
    let sbruto = document.getElementById("sbruto").value;

    if (sbruto <= 1621) {
        let vdesconto = 7.5 / 100 * sbruto;
        let sliquido = sbruto - vdesconto;
        document.getElementById("vdesconto").value = vdesconto.toFixed(2);
        document.getElementById("sliquido").value = sliquido.toFixed(2);
    }
    else if (sbruto <= 2902.84) {
        let vdesconto = 9 / 100 * sbruto;
        let sliquido = sbruto - vdesconto;
        document.getElementById("vdesconto").value = vdesconto.toFixed(2);
        document.getElementById("sliquido").value = sliquido.toFixed(2);
    }
    else if (sbruto <= 4354.27) {
        let  vdesconto = 12 / 100 * sbruto;
        let sliquido = sbruto - vdesconto;
        document.getElementById("vdesconto").value = vdesconto.toFixed(2);
        document.getElementById("sliquido").value = sliquido.toFixed(2);
    }
    else {
        let vdesconto = 14 / 100 * sbruto;
        let sliquido = sbruto - vdesconto;
        document.getElementById("vdesconto").value = vdesconto.toFixed(2);
        document.getElementById("sliquido").value = sliquido.toFixed(2);
    }
}

function cadastrar() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let cfs = document.getElementById("cfs").value;

    if (nome === "") {
        document.getElementById("resultado").value = "Digite seu nome";
    }
    else if (email.indexOf("@") === -1) {
        document.getElementById("resultado").value = "Email invalido";
    }
    else if (senha !== cfs) {
        document.getElementById("resultado").value = "As senhas estão erradas";
    }
    else {
        document.getElementById("resultado").value = "Cadastro realizado";
    }
}

function limpar(){
    document.getElementById("nome").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("resultado").value = "";
    document.getElementById("cfs").value = "";
    document.getElementById("email").value = "";
}

function voto(){
    let idade = parseFloat(document.getElementById("idade").value);
    if (idade >= 16) {
        document.getElementById("idr").value = "Pode decidir o pior para o paìs"
        
    }
    else {
        document.getElementById("idr").value = "Não pode decidir o futuro do paìs"
    }
}