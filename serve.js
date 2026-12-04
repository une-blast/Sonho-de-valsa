
const express = require('express');

const app = express();
const PORT = 3000;

// Configuração do EJS
app.set('view engine', 'ejs');

// Permite receber dados do formulário
app.use(express.urlencoded({ extended: true }));

// Gera o número aleatório apenas uma vez
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Rota principal: exibe o formulário
app.get('/', (req, res) => {
    res.render('index', {
        mensagem: 'Tente adivinhar o número entre 1 e 100!',
        palpite: ''
    });
});

// Recebe o palpite do usuário
app.post('/adivinhar', (req, res) => {
    const palpite = Number(req.body.palpite);
    let mensagem;

    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
        mensagem = 'Digite um número inteiro entre 1 e 100.';
    } else if (palpite > numeroSecreto) {
        mensagem = 'Muito alto! Tente um número menor.';
    } else if (palpite < numeroSecreto) {
        mensagem = 'Muito baixo! Tente um número maior.';
    } else {
        mensagem = 'Parabéns! Você acertou o número!';
    }

    res.render('index', {
        mensagem: mensagem,
        palpite: palpite
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
