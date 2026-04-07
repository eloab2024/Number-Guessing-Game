//faz uma variável do express instalado
const express = require('express');
const cors = require('cors');
//cria um servidor usando o express
const app = express();
app.use(cors());
//funcao numero aleatorio de 1 a 100
function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let numeroSecreto;
let numeroEscolhido;
//criar rota
app.get('/', (req, res) => {
    res.send ('API funcionando');
});
//cria a rota
app.get('/game', (req, res) => {
    numeroSecreto = numeroAleatorio(1, 100);
    console.log(numeroSecreto);
    res.json('Jogo iniciado!');
});
//comparação número escolhido e número secreto
app.get('/guess', (req, res) => {
    numeroEscolhido = parseInt(req.query.numero);
    if (numeroSecreto > numeroEscolhido) {
        res.send('O número secreto é maior');
    } else if (numeroSecreto < numeroEscolhido) {
        res.send('O número secreto é menor');
    } else {
        res.send('Parabéns! Você achou o número secreto');
    }
});
//definir porta
const PORT = 3000;
//faz o servidor rodar
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/game`);
});