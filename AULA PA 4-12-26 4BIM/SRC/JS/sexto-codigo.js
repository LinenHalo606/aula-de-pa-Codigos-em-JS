function Calcularemprestimo(){
    salario = Number(document.getElementById('salario').value);
    valoremprestimo = Number(document.getElementById('valor-emprestimo').value);
    parcelas = Number(document.getElementById('parcelas').value);

    if (parcelas > 1 && parcelas < 25 ){
        alert('Prazo permitido');
    }
    else {
        alert('prazo nao permitido!');
        return;
    }
    valorparcela = valoremprestimo / parcelas

    if (valorparcela > salario * 0.30 ){
        alert(`Valor muito alto de parcela. R$${valorparcela}`);
        return;
    }
    else {
        document.getElementById('emprestimo-text').textContent = `Seu emprestimo foi aprovado!!! Ficou em ${parcelas} parcelas de ${valorparcela.toFixed(2)}`;
    }
};