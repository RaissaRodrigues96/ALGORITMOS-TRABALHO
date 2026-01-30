function sistemaEntrada (vet){
    for(let i = 0;i < vet.lenght;i++){
        let quarto = parseInt(prompt("digite um numero"))
        quarto = vet[i]
        if(vet[i] === 4 || vet[i] === 13 || vet[i] === 8){
            return 'Quarto Ocupado'
        }else{
           let nome = prompt("digite o nome do hóspede")
            nome = quarto[i]
            return nome 
        }
    }  
}
function sistemaSaida (){
    
}
let vetor = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
let resultado = sistemaEntrada(vetor)

