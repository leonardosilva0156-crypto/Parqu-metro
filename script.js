
class parquimetro {
    constructor(){
        this.horas = [
            {minutos: 30, valor: 1.00},
            {minutos: 60, valor: 1.75},
            {minutos: 120, valor: 3.00},
        ];
        this.dinheiro = parseFloat(document.getElementById("dinheiro").value);
        this.troco = [
         {valor: this.dinheiro - this.horas[0].valor},
         {valor: this.dinheiro - this.horas[1].valor},
         {valor: this.dinheiro - this.horas[2].valor},
        ];
       
    }
    
    calcular(){
     let dinheiro = parseFloat(document.getElementById("dinheiro").value);
     let troco = [
         {valor: dinheiro - this.horas[0].valor},
         {valor: dinheiro - this.horas[1].valor},
         {valor: dinheiro - this.horas[2].valor},
        ];
            
     if (dinheiro == this.horas[0].valor)
        alert("Muito obrigado, você tem direito a 30 minutos de estacionamento.");

     else if (dinheiro == this.horas[1].valor)
        alert("Muito obrigado, você tem direito a 1 hora de estacionamento.");

     else if (dinheiro == this.horas[2].valor)
        alert("Muito obrigado, você tem direito a 2 horas de estacionamento.");
    
     else if (dinheiro < this.horas[0].valor)
        alert("Valor insuficiente, nosso preço minimo é de R$1,00 para estacionar!");

     else if (dinheiro > troco[0].valor && dinheiro < this.horas[1].valor)
        alert("muito obrigado, seu troco é de R$"+ troco[0].valor.toFixed(2) + " e você tem direito a 30 minutos de estacionamento.");

     else if (dinheiro > troco[1].valor && dinheiro < this.horas[2].valor)
        alert("muito obrigado, seu troco é de R$"+ troco[1].valor.toFixed(2) + " e você tem direito a 1 hora de estacionamento.");

     else if (dinheiro > troco[2].valor)
        alert("muito obrigado, seu troco é de R$"+ troco[2].valor.toFixed(2) + " e você tem direito a 2 horas de estacionamento.");
    

     else{
        alert("Valor inválido, por favor tente novamente!");

     
}
}

}

const estacionamento = new parquimetro();
