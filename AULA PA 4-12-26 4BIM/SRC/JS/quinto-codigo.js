function desconto(){
    vip = document.getElementById('cliente-vip').checked;
    valor = Number(document.getElementById('valor-compra').value);
    porcentagemDesconto = 0;

    if (valor <= 0){
        alert('valor invalido');
        return;
    }
    if (valor > 200.00){
        porcentagemDesconto += 10;
        alert('Você ganhou desconto!!!!')
    }
    if (vip){
       porcentagemDesconto += 5;    
    }

    valorfinal = valor * (1- porcentagemDesconto / 100);
    alert(`Valor final é: R$${valorfinal.toFixed(2)}`);
};

function Comprar(){
    vip = document.getElementById('cliente-vip').checked;
    valor = Number(document.getElementById('valor-compra').value);
    porcentagemDesconto = 0;

    if (valor <= 0){
        return;
    }
    if (valor > 200.00){
        porcentagemDesconto += 10;
    }
    if (vip){
       porcentagemDesconto += 5;    
    }

    valorfinal = valor * (1- porcentagemDesconto / 100);
    alert(`Você comprou por: R$${valorfinal.toFixed(2)}`);
}