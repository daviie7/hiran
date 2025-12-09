// login

// Obtém o formulário de login pelo ID
const loginForm = document.getElementById('login-form');

// Adiciona um "ouvinte" de evento para quando o formulário for submetido
loginForm.addEventListener('submit', function(event) {
    // Impede o envio padrão do formulário (que faria a página recarregar)
    event.preventDefault(); 
    
    // Obtém os valores dos campos
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    
    const email = emailInput.value;
    const senha = senhaInput.value;

    // Login testar
    
    const EMAIL_CORRETO = 'hiran@gmail.com';
    const SENHA_CORRETA = '12345678';
    
    console.log('--- Tentativa de Login ---');
    console.log('E-mail digitado:', email);
    console.log('Senha digitada:', senha);

    if (email === EMAIL_CORRETO && senha === SENHA_CORRETA) {
        alert('Login realizado com sucesso! Bem-vindo(a)!');
        window.location.href = 'home.html'; 
    } else {
        alert('E-mail ou senha inválidos. Tente novamente.');
        
    }
});

// Verificar se as senhas do formulario são iguais
document.getElementById('registration-form').addEventListener('submit', function(event) {
    const senha = document.getElementById('senha').value;
    const confirmaSenha = document.getElementById('confirma-senha').value;

    if (senha !== confirmaSenha) {
        alert('As senhas não coincidem!');
        event.preventDefault(); // Impede o envio do formulário
        document.getElementById('confirma-senha').focus();
    }
});