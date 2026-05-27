document.getElementById("form-contato").addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("mensagem-retorno").style.display="block";

});


function fecharMensagem(){

document.getElementById("mensagem-retorno").style.display="none";

}