let saldo = 0.0; 
function realizarDeposito() {
    const input = document.getElementById('valorDeposito');
    const valor = parseFloat(input.value);
    
    if (isNaN(valor) || valor <= 0) {
        alert('Por favor, insira um valor válido para depósito.');
        input.value = '';
        return;
    }

    if (valor > 5000) {
        alert('Limite máximo por depósito: R$ 5.000,00');
        return;
    }

    saldo += valor;
    alert(`Depósito de R$ ${valor.toFixed(2)} realizado com sucesso!\nSaldo atual: R$ ${saldo.toFixed(2)}`);
    input.value = '';
}

function realizarSaque() {
    const input = document.getElementById('valorSaque');
    const valor = parseFloat(input.value);
    
    if (isNaN(valor) || valor <= 0) {
        alert('Por favor, insira um valor válido para saque.');
        input.value = '';
        return;
    }

    if (valor > saldo) {
        alert('Saldo insuficiente para realizar o saque.');
        return;
    }

    if (valor > 1000) {
        alert('Limite máximo por saque: R$ 1.000,00');
        return;
    }

    saldo -= valor;
    alert(`Saque de R$ ${valor.toFixed(2)} realizado com sucesso!\nSaldo atual: R$ ${saldo.toFixed(2)}`);
    input.value = '';
}

function consultarSaldo() {
    alert(`=== SALDO DA CONTA ===\nSaldo atual: R$ ${saldo.toFixed(2)}`);
}
;