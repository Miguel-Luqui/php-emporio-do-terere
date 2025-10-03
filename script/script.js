function mascaraTelefone(event) {
    let tecla = event.key;
    let telefone = event.target.value.replace(/\D+/g, "");

    if (/^[0-9]$/i.test(tecla)) {
    telefone = telefone + tecla;
    let tamanho = telefone.length;
    
    if (tamanho >= 12) {
    return false;
    }
    
    if (tamanho > 10) {
    telefone = telefone.replace(/^(\d\d)(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else if (tamanho > 5) {
    telefone = telefone.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    } else if (tamanho > 2) {
    telefone = telefone.replace(/^(\d\d)(\d{0,5})/, "($1) $2");
    } else {
    telefone = telefone.replace(/^(\d*)/, "($1");
    }
    
    event.target.value = telefone;
    }
    
    if (!["Backspace", "Delete", "Tab"].includes(tecla)) {
    return false;
    }
    }

    document.getElementById("formContato").addEventListener("submit", function(event) {
        event.preventDefault();

        var nome = document.getElementById("nome").value;
        var email = document.getElementById("email").value;
        var telefone = document.getElementById("phone").value;
        var mensagem = document.getElementById("mensagem").value;

        var url = `formAction.html?name=${encodeURIComponent(nome)}&email=${encodeURIComponent(email)}&phone=${encodeURIComponent(telefone)}&message=${encodeURIComponent(mensagem)}`;

        window.location.href = url;

        alert("A mensagem foi enviada com sucesso. Agradeçemos por entrar em contato!");
    });