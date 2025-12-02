document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;
    const confirmaSenha = document.getElementById('confirmaSenha').value;
    const mensagemDiv = document.getElementById('mensagem');

    mensagemDiv.style.display = 'block';
    mensagemDiv.className = '';

    const validarEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    // 1. Verifica se falta algum campo
    if (!nome || !email || !usuario || !senha || !confirmaSenha) {
        mensagemDiv.classList.add('erro');
        mensagemDiv.textContent = 'Erro: Por favor, preencha todos os campos.';
        return; 
    } else {
        // 2. Se preencheu tudo, verifica se o email é VALIDO
        if (validarEmail(email)) {
            
            // 3. Se email ok, verifica se a senha tem TAMANHO ok
            if (senha.length >= 8) {

                // 4. Se tamanho ok, verifica se as senhas SÃO IGUAIS
                if (senha === confirmaSenha) {
                    
                    // SUCESSO: Passou por todas as portas
                    mensagemDiv.classList.add('sucesso');
                    mensagemDiv.textContent = 'Cadastro realizado com sucesso!';
                
                } else {
                    // Erro do if (senha === confirmaSenha)
                    mensagemDiv.classList.add('erro');
                    mensagemDiv.textContent = 'Erro: As senhas não coincidem.';
                }

            } else {
                // Erro do if (senha.length >= 8)
                mensagemDiv.classList.add('erro');
                mensagemDiv.textContent = 'Erro: A senha deve ter pelo menos 8 dígitos.';
            }

        } else {
            // Erro do if (validarEmail(email))
            mensagemDiv.classList.add('erro');
            mensagemDiv.textContent = 'Erro: Por favor, insira um endereço de e-mail válido.';
        }
    }
});