function Calcular(operacao) {
   
    let txt1 = document.getElementById('num1').value
    let txt2 = document.getElementById('num2').value
    
  
    if (txt1 === "" || txt2 === "") {
        alert("VERIFIQUE TODOS OS CAMPOS PORFAVOR!")
        return;
    }
    
  
    let num1 = Number(txt1)
    let num2 = Number(txt2)
    let resfinal = ""

   
    if (operacao === '+') {
        resfinal = num1 + num2
    } else if(operacao === '-'){
        resfinal = num1 - num2
    } else if (operacao === '/') {
        resfinal = num1 / num2
    } else if (operacao === '%') {
        resfinal = (num1 * num2) / 100 
    } else {
        resfinal = num1 * num2 
    }

    
    document.getElementById("resultado").innerText = `Resultado : ${resfinal}`
}

function Limpar() {
   
    document.getElementById("num1").value = ""
    document.getElementById("num2").value = ""
    document.getElementById("resultado").innerText = "Digite os Numeros!"
}