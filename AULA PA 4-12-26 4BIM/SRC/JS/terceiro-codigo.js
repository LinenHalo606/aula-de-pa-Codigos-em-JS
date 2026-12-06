function VerificaIdade(){
    idade = Number(document.getElementById('input-idade').value)

    if (idade >= 18){
        document.getElementById('texto-idade').textContent = `Você é maior de idade, foi aprovado para o exame da carteira de habilitação`;
    }
    else {
        alert('Você não tem idade suficiente!')
    }
};