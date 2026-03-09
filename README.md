# Jokenpo - Aplicação Docker

Uma aplicação web interativa de **Pedra, Papel e Tesoura (Jokenpo)** executada em um container Docker com Apache.

---

## 📋 Descrição do Projeto

A aplicação permite que o usuário jogue Pedra, Papel e Tesoura contra o computador. É uma implementação simples e interativa, executada em um servidor Apache dentro de um container Docker.

---

## 📁 Estrutura de Arquivos

```
docker-projects/
├── docker-compose.yml  # Configuração do Docker Compose
├── app/                # Conteúdo da aplicação web
│   ├── index.html     # Arquivo principal HTML
│   ├── scripts/       # Scripts JavaScript
│   │   └── script.js  # Lógica da aplicação
│   └── README.md      # Documentação da aplicação
└── README.md          # Este arquivo
```

---

## 🚀 Como Executar

### ⚠️ Requisito Importante

Para que a aplicação funcione corretamente com o comando `docker-compose up -d`, o **conteúdo da pasta `app` deve estar localizado em `/compose/srv-apache/app`** no host.

### Passos para Setup

1. **Copie o conteúdo da pasta `app` para o local correto:**
   ```bash
   mkdir -p /compose/srv-apache
   cp -r app /compose/srv-apache/
   ```

2. **Inicie os containers:**
   ```bash
   docker-compose up -d
   ```

3. **Acesse a aplicação:**
   - Abra seu navegador e acesse `http://localhost`

4. **Parar os containers:**
   ```bash
   docker-compose down
   ```

---

## 🔧 Configuração do Docker Compose

O arquivo `docker-compose.yml` está configurado da seguinte forma:

```yaml
services:
  server:
    image: httpd              # Usa a imagem oficial do Apache
    volumes:
      - /compose/srv-apache/app:/usr/local/apache2/htdocs/  # Mapeia a pasta local para a raiz do Apache
    ports:
      - 80:80                # Expõe a porta 80
```

### 📌 Volumes Explicado

- **Host**: `/compose/srv-apache/app` - Pasta onde os arquivos da aplicação estão no seu computador
- **Container**: `/usr/local/apache2/htdocs/` - Pasta raiz do servidor Apache dentro do container

Quando você executar `docker-compose up -d`, Docker criará um volume que sincroniza os arquivos entre essas duas pastas. Isso significa que:
- Os arquivos em `/compose/srv-apache/app` ficam disponíveis no servidor Apache
- Qualquer alteração nesses arquivos é refletida automaticamente no servidor (sem precisar reiniciar)

---

## 🎮 Como Funciona a Aplicação

1. **Menu Inicial**: Exibe um botão "Iniciar" para começar o jogo
2. **Seleção do Jogador**: O jogador escolhe entre:
   - 🪨 Pedra
   - 📄 Papel
   - ✂️ Tesoura
3. **Jogada do Computador**: O computador seleciona aleatoriamente sua jogada
4. **Resultado**: Comparação entre as jogadas e exibição do resultado

---

## 📝 Arquivos da Aplicação

### `app/index.html`
- Arquivo principal da aplicação
- Estrutura HTML com Bootstrap para estilização
- Container para exibição da interface do jogo

### `app/scripts/script.js`
- Lógica principal da aplicação
- Funções para inicializar o jogo, processar jogadas e determinar o vencedor

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Framework CSS**: Bootstrap 5.3.8
- **Backend**: Apache HTTP Server
- **Containerização**: Docker & Docker Compose

---

## ⚡ Troubleshooting

### A aplicação não aparece ao acessar `http://localhost`

**Problema**: Os arquivos não estão no local correto.

**Solução**: 
```bash
# Verifique se a pasta existe
ls -la /compose/srv-apache/app/

# Se não existir, copie os arquivos
mkdir -p /compose/srv-apache
cp -r app /compose/srv-apache/
```

### Porta 80 já está em uso

**Solução**: Modifique a porta no `docker-compose.yml`:
```yaml
ports:
  - 8080:80  # Acesse em http://localhost:8080
```

### Preciso parar o container

```bash
docker-compose down
```

---

## 📚 Documentação Adicional

Para mais detalhes sobre a lógica da aplicação, veja [app/README.md](app/README.md)

---

## 👨‍💻 Desenvolvido com ❤️
