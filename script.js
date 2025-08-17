const campoNome = document.getElementById("nome");
const campoMensagem = document.getElementById("mensagem");
const telefone = "5511976509342";

function mandarMensagem(event){
    event.preventDefault();

    const texto = `Olá! me chamo ${campoNome.value}, ${campoMensagem.value}`
    const msgFormatada = encodeURIComponent(texto);
    
    const url = `https://wa.me/${telefone}/?text=${msgFormatada}`;
    
    window.open(url, '_blank');
    limpaCampos()
}

function limpaCampos(){
    campoNome.value = "";
    campoMensagem.value = "";
}

