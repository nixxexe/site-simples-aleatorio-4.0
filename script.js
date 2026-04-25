var array = ["nada", "falta de algo", "não existencia de algo", 42, false]

var listaCompras = ["leite", "queijo", "presunto"];


function preencherSelect(){


    var htmlFinal = "";

    var tamanhoLista = listaCompras.length;


    for(var i = 0; i < tamanhoLista; i++){

        htmlFinal += "<option>" + listaCompras[i] + "</option>"

    }

    

    document.getElementById("meuSelect").innerHTML = htmlFinal;


}


function adicionarItem() {

    

    var valorInput = document.getElementById("inputItem").value; 

    listaCompras.push(valorInput);

    preencherSelect();

    

}

function soma() {

    var num1 = parseInt(document.getElementById("input1").value);

    var num2 = parseInt(document.getElementById("input2").value);

  

    document.getElementById("resultado").innerHTML = num1 + num2;

}


function sub() {

    var num1 = parseInt(document.getElementById("input1").value);

    var num2 = parseInt(document.getElementById("input2").value);

  

    document.getElementById("resultado").innerHTML = subConta(num1, num2);

}

function subConta(numero1, numero2) {

    var subtracao = numero1 - numero2;

    return subtracao;

}

var num1;

var num2;


function pegaValoresInput() {

    num1 = parseInt(document.getElementById("input1").value);

    num2 = parseInt(document.getElementById("input2").value);

}

function mult() {

    pegaValoresInput();

    document.getElementById("resultado").innerHTML = num1 * num2;

}


function divisao() {

    pegaValoresInput();

    document.getElementById("resultado").innerHTML = num1 / num2;

}

function criaInputs() {

    

    var numInputs = parseInt(document.getElementById("numeroInputs").value);

    var htmlFinal = "";

    for(var i = 0; i < numInputs; i++) {

        htmlFinal += "<input class='inputMedia'><br><br>";

    }

    document.getElementById("divInputs").innerHTML = htmlFinal;

    

}

function calcularMedia() {

    

    var inputs = document.getElementsByClassName("inputMedia");

    var numeroInputs = inputs.length;


    var soma = 0;


    for(var i = 0; i < numeroInputs; i++) {

        soma += parseInt(inputs[i].value);

    }


    document.getElementById("mediaFinal").innerHTML = soma / numeroInputs;


}





