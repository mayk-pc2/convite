function responder(escolha) {
    if (escolha === 'sim') {
        // O número dela formatado (sem espaços ou traços)
        var numero = "5598981452388"; 
        var mensagem = "Eu aceito o convite! Te vejo às 20h. ❤️";
        
        // Criando o link do WhatsApp
        var url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
        
        // Abre o WhatsApp dela em uma nova aba
        window.open(url, '_blank');
    } else {
        alert("Opção inválida! Tente novamente. 😉");
    }
}