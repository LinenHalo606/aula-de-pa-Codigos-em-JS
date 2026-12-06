function ValorNumero (){
    N1 = Number(document.getElementById('input1').value)
    N2 = Number(document.getElementById('input2').value)
    N3 = Number(document.getElementById('input3').value)
    
    if (N1 < N2 && N1 < N3) {
        alert(`O menor numero é: ${N1}`);
    }
    
    else if (N2 < N1 && N2 < N3) {
        alert(`O menor número é: ${N2}`);
    }

    else {
        alert(`O menor número é: ${N3}`)
    }

    document.getElementById('exibir-ordem').textContent = `A ordem dos números é ${N1}, ${N2}, ${N3}. Essa é a ordem pq foi a que vc colocou, se quer ordem numerica ai se vira`
}
