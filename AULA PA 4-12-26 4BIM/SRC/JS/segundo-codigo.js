function Multiplicar (){
    N1 = Number(document.getElementById('input1').value);
    N2 = Number(document.getElementById('input2').value);
    N3 = Number(document.getElementById('input3').value);
    N4 = Number(document.getElementById('input4').value);

    resultado = N1 * N2 * N3 * N4 

    document.getElementById('resultado-multiplicar').textContent = `O resultado da sua multiplicacao de 4 numeros eeeehhhhhh ${resultado}`;
};

function Somar (){
    N1 = Number(document.getElementById('input1').value);
    N2 = Number(document.getElementById('input2').value);
    N3 = Number(document.getElementById('input3').value);
    N4 = Number(document.getElementById('input4').value);

    resultado = N1 + N2 + N3 + N4

    document.getElementById('resultado-somar').textContent = `O resultado da sua querida soma eeeeehhhh ${resultado}`;
};

function Subtrair(){
    N1 = Number(document.getElementById('input1').value);
    N2 = Number(document.getElementById('input2').value);
    N3 = Number(document.getElementById('input3').value);
    N4 = Number(document.getElementById('input4').value);

    resultado = N1 - N2 - N3 - N4 

    document.getElementById('resultado-subtrair').textContent = `O resultado da sua subtração(que é a segunda pior operação básica) ${resultado}`;
};

function Expoente (){
    N1 = Number(document.getElementById('input1').value);
    N2 = Number(document.getElementById('input2').value);
    N3 = Number(document.getElementById('input3').value);
    N4 = Number(document.getElementById('input4').value);

    resultado = N1 ** N2 + N3 ** N4

    document.getElementById('resultado-potenciacao').textContent = `O resultado da sua Potenciacao(que é uma das melhores operações) eeeehhhhhh ${resultado}`;
};