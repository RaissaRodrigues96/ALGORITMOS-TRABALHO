let quantidade_dias = 0
let valor_diaria = 150
let faturamento_total = 0
document.write("STATUS DOS QUARTOS <br>")
function verificaQuartos(quartos){
    for(let i = 1;i < quartos.length;i++){
        let verifica = quartos[i] ? `Ocupado: ${quartos[i]}`: "Livre"
        document.write(`Quarto ${i}: ${verifica}`)
    }
}
function checkInQuartos(quartos){
    let num_quartos = parseInt(prompt("Escolha o número do quarto (1 ao 15)"))
    if(num_quartos < 1 || num_quartos > 15){
        document.write(`Número inválido!Digite de 1 a 15`)
        return quartos
    }
        if(quartos[num_quartos] != null){
            document.write(`Quarto ${num_quartos} está ocupado!`)
            return quartos 
        }else{
            let nome = prompt("Qual o nome do hóspede?")
            quartos[num_quartos]  = nome
            document.write(`Check-in realizado!<br>Quarto: ${num_quartos} e Hóspede: ${nome}`)
            return quartos
    }
}

function checkOutQuartos(quartos){
    let num_quartos = parseInt(prompt("Digite o número do quarto"))
    if(num_quartos < 1 || num_quartos > 15){
        document.write(`Número invlido!Digite de 1 a 15`)
        return quartos
    }if(quartos[num_quartos] === null){
        document.write(`Quarto ${num_quartos} está vazio!`)
        return quartos
    }else{
        let dias = parseInt(prompt("Quantos dias o hóspede ficou no hotel? "))
        let valor = valor_diaria * dias
        document.write(`O quarto ${num_quartos},ficou hospedado por ${dias} dias e seu valor a pagar é de ${valor}`)

        quartos[num_quartos] = null
        faturamento_total += valor
    }
}





