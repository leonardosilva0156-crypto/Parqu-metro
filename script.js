
class parquimetro {
    constructor(){
        this.horas = [
            {minutos: 60, valor: 10},
            {minutos: 120, valor: 18},
            {minutos: 180, valor: 25},
        ];
        this.dinheiro = parseFloat(document.getElementById("dinheiro").value);
        this.troco = this.dinheiro - this.horas[0].valor;
       
    }
    
    calcular(){
     let dinheiro = parseFloat(document.getElementById("dinheiro").value);
     let troco = dinheiro - this.horas[0].valor;
            
     if (dinheiro == this.horas[0].valor)
        alert("Muito obrigado, você tem direito a 1 hora de estacionamento.");

     else if (dinheiro == this.horas[1].valor)
        alert("Muito obrigado, você tem direito a 2 horas de estacionamento.");

     else if (dinheiro == this.horas[2].valor)
        alert("Muito obrigado, você tem direito a 3 horas de estacionamento.");
    
     else if (dinheiro < this.horas[0].valor)
        alert("Valor insuficiente, nosso preço minimo é de R$10,00 para estacionar!");

     else if (dinheiro > this.horas[0].valor)
        alert("muito obrigado, seu troco é de R$"+ troco.toFixed(2) + " e você tem direito a 1 hora de estacionamneto.");
    

     else{
        alert("Valor inválido, por favor tente novamente!");

     
}
}

}

const estacionamento = new parquimetro();
