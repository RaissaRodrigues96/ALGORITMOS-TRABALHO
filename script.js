let quartos = []
let valor_diaria = 150
let faturamento_total = 0

for (let i = 0; i < 15; i++) {
    quartos[i] = null
}

quartos[3] = "Ana"
quartos[12] = "Pedro"
quartos[8] = "Maria"

function checkIn_Hotel (){

        let num_quartos = parseInt(prompt("Escolha o número do quarto (1 a 15)"))

        if(num_quartos < 1 || num_quartos > 15){
            alert(`Quarto Inválido! Digite 1 a 15`)
            return 
        }

        let ocupa = num_quartos - 1

        if(quartos[ocupa] !== null){
           alert(`Quarto ${num_quartos} - Ocupado por: ${quartos[ocupa]}`)
        }else{
            let nome = prompt("Digite o nome do hóspede")
            quartos[ocupa] = nome
            alert(`Check-In realizado! Quarto ${num_quartos} e Hóspede - ${nome}`)
        }

 }

function checkOut_Hotel(){
    let num_quartos = parseInt(prompt("Escolha o número do quarto (1 a 15)"))

    if(num_quartos < 1 || num_quartos > 15){
        alert(`Quarto Inválido! Digite 1 a 15`)
        return 
    }

    let ocupa = num_quartos - 1

    if(quartos[ocupa] === null){
        alert(`Quarto ${num_quartos} está Livre`)
    }else{
        let dias = parseInt(prompt("Digite a quantidade de dias que hóspede ficou no hotel"))
        let valor_final = valor_diaria * dias
        alert(`Hóspede ${quartos[ocupa]},se hospedou por ${dias} dias e pagou o check-out o valor de ${valor_final}`)    
    
        faturamento_total += valor_final
        quartos[ocupa] = null
    }
}

function lista_ocupacao(){
    let lista = ""
    for(let i = 0;i < quartos.length;i++){
        if(quartos[i] === null){
            lista += `[Quarto ${i + 1} - Livre]\n`
        }else{
            lista += `[Quarto ${i + 1} - Ocupado: ${quartos[i]}]\n`
        }
    }

    alert(lista)
}
function buscar_hospede(){
    let nome = prompt("Digite o nome do hóspede")
    let nomeLowerCase = nome.toLowerCase()

    for(let i = 0; i < quartos.length;i++){
        if(quartos[i] !== null){
            let hospedeLowerCase = quartos[i].toLowerCase()

        if(hospedeLowerCase === nomeLowerCase){
                alert(`${quartos[i]} está hospedado(a) no quarto ${i + 1}`)
                return
            }
        }
    }
    alert("Hóspede não encontrado!")
}

function fechar_turno() {
    let ocupados = 0
    let livres = 0
    let mapa = ""

    for (let i = 0; i < quartos.length; i++) {
        if (quartos[i] === null) {
            livres++
            mapa += `[Quarto ${i + 1} - Livre]\n`
        } else {
            ocupados++
            mapa += `[Quarto ${i + 1} - Ocupado: ${quartos[i]}]\n`
        }
    }

    alert(
        `RELATÓRIO FINAL \n\n${mapa}\n` +
        `Quartos ocupados: ${ocupados}\n` +
        `Quartos livres: ${livres}\n` +
        `Faturamento total: R$ ${faturamento_total}`
    )
}
