# Jokenpo - Aplicação Web

Uma aplicação web interativa de **Pedra, Papel e Tesoura (Jokenpo)** desenvolvida com HTML, CSS e JavaScript.

---

## 📋 Descrição do Projeto

A aplicação permite que o usuário jogue Pedra, Papel e Tesoura contra o computador. É uma implementação simples e interativa, perfeita para aprender ou se divertir com JavaScript vanilla e Bootstrap.

---

## 📁 Estrutura de Arquivos

```
docker-projects/
├── index.html          # Arquivo principal HTML com estrutura da página
├── scripts/
│   └── script.js       # Lógica da aplicação em JavaScript
└── README.md           # Este arquivo
```

---

## 🎮 Como Funciona

### Fluxo da Aplicação

1. **Menu Inicial**: Exibe um botão "Iniciar" para começar o jogo
2. **Seleção do Jogador**: O jogador escolhe entre:
   - 🪨 Pedra (1)
   - 📄 Papel (2)
   - ✂️ Tesoura (3)
3. **Jogada do Computador**: O computador seleciona aleatoriamente sua jogada
4. **Resultado**: Comparação entre as jogadas e exibição do resultado

### Funções Principais

| Função | Descrição |
|--------|-----------|
| `main()` | Inicializa a aplicação |
| `menu(info)` | Exibe o menu inicial |
| `player()` | Mostra as opções de jogada para o jogador |
| `computer()` | Gera a jogada aleatória do computador |
| `game(play)` | Processa a jogada do jogador e compara com o computador |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da página
- **CSS3**: Estilização via [Bootstrap 5.3.8](https://getbootstrap.com/)
- **JavaScript (Vanilla)**: Lógica da aplicação
- **CDN**: Bootstrap e dependências externas

---

## 🚀 Como Usar

1. Abra o arquivo `index.html` em um navegador compatível
2. Clique no botão "Iniciar" para começar
3. Selecione sua jogada: Pedra, Papel ou Tesoura
4. Veja o resultado da batalha contra o computador

---

## ⚠️ Problemas Conhecidos e Melhorias

### 🐛 Bug na Função `computer()`

**Problema Atual:**
```javascript
computer = ()=>{
    game = Math.floor(Math.random() * 10)  // ❌ Shadowing da função game
    if (game > 3) {
        computer()  // ❌ Recursão potencialmente infinita
    }
    return game
}
```

**Problemas:**
- Reatribuição da variável `game` à função, causando shadowing
- Range de 0-9 em vez de 1-3 (as opções válidas)
- Recursão desnecessária que pode causar erro de stack

**Solução Recomendada:**
```javascript
computer = ()=>{
    const computerMove = Math.floor(Math.random() * 3) + 1; // Retorna 1, 2 ou 3
    return computerMove;
}
```

### 📌 Outras Melhorias Sugeridas

1. **Implementar lógica de comparação**: A função `game()` não implementa a comparação entre as jogadas
2. **Adicionar validação**: Validar entrada do jogador (apenas 1, 2 ou 3)
3. **Adicionar pontuação**: Manter registro de vitórias, derrotas e empates
4. **Melhorar UI**: Exibir resultado visualmente com cores ou animações
5. **Responsividade**: Testar em diferentes tamanhos de tela
6. **Efeitos visuais**: Adicionar animações entre jogadas
7. **Acessibilidade**: Adicionar labels ARIA e melhorar contraste
8. **Estilo CSS separado**: Criar arquivo CSS dedicado em `styles/style.css`

---

## 📝 Notas

- A aplicação usa Bootstrap 5.3.8 do CDN para estilização
- O projeto está pronto para ser containerizado com Docker (conforme o nome da pasta)
- Recomenda-se corrigir o bug na função `computer()` antes de usar em produção

---

## 👨‍💻 Autor

Projeto de prática em JavaScript e HTML/CSS

---

## 📚 Referências

- [MDN - Pedra, Papel, Tesoura](https://developer.mozilla.org/pt-BR/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [JavaScript.info](https://javascript.info/)
