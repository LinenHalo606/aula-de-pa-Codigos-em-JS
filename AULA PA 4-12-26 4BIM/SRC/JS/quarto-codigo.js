
function VerificaSalario(){
    SB = Number(document.getElementById('salario-bruto').value);
    if (SB <= 1980.38){
        alert('você cumpre o primeiro requisito. Insira a quantidade de dependentes em seu nome');
        
    }
    else {
        alert('Você nao cumpre o requisito de salário.')
    }
    
    
};

function CalculaBeneficio(){
    SB = Number(document.getElementById('salario-bruto').value);
    dependentes = Number(document.getElementById('dependentes').value);
         
        if (SB > 1980.38){
            alert('Você não cumpre o requisito salário.');
            return;
        }
        if (dependentes > 0){
            resultado = dependentes * 67.54
            document.getElementById('SF-resultado').textContent = `Você tem direito à R$${resultado.toFixed(2)} de benficio!`
        }
        else {
            alert('Você nao tem dependentes, então nao ganha benefício.')
        }       
};