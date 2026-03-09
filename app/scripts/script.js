display = document.querySelector('.display');
texts = {
    1: "Pedra",
    2: "Papel",
    3: "Tesoura"
}

function main() {

    menu(display)

}

menu = (display) => {
    display.innerHTML += `<h2>Começar partida!</h2>
                <button onclick="player()">Iniciar</button>`
}

player = () => {
    display.innerHTML = ""
    display.innerHTML = `<h2>Selecione sua jogada:</h2>
    <div class="options d-flex flex-row justify-content-around" style="width: 100%">
    <button onclick="game(1)">Pedra</button>
    <button onclick="game(2)">Papel</button>
    <button onclick="game(3)">Tesoura</button>
    </div>`

}

game = (play) => {
    display.innerHTML = ""
    let total
    computer = Math.floor(Math.random() * 3 + 1)

    display.innerHTML += `<h3> Player: ${texts[play]} | Computer: ${texts[computer]} </h3`
    play == computer ? display.innerHTML = `<h2>Empate</h2><button onclick="player()">Jogar novamente</button>` : total = computer + play

    


    if (computer != play) {
        console.log("entrou")
        switch (total) {
            case 3:
                play > computer ? display.innerHTML += `<h2>Jogador Venceu!</h2><button onclick="player()">Jogar novamente</button>` : display.innerHTML += `<h2>Computador Venceu!</h2><button onclick="player()">Jogar novamente</button>`
                break
            case 4:
                play < computer ? display.innerHTML += `<h2>Jogador Venceu!</h2><button onclick="player()">Jogar novamente</button>` : display.innerHTML += `<h2>Computador Venceu!</h2><button onclick="player()">Jogar novamente</button>`
                break
            case 5:
                play > computer ? display.innerHTML += `<h2>Jogador Venceu!</h2><button onclick="player()">Jogar novamente</button>` : display.innerHTML += `<h2>Computador Venceu!</h2><button onclick="player()">Jogar novamente</button>`
                break
        }
    }



}

main();