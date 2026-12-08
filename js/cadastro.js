/* =====================================
   LAÇOS SOLIDÁRIOS
   Cadastro - JavaScript
===================================== */


/* ELEMENTOS DO FORMULÁRIO */

const formulario = document.getElementById("formCadastro");

const campoSenha = document.getElementById("senha");

const botaoMostrarSenha =
    document.getElementById("mostrarSenha");

const campoCelular = document.getElementById("celular");

const mensagem = document.getElementById("mensagem");


/* MOSTRAR E OCULTAR SENHA */

botaoMostrarSenha.addEventListener("click", function () {

    if (campoSenha.type === "password") {

        campoSenha.type = "text";

        botaoMostrarSenha.textContent = "Ocultar";

    } else {

        campoSenha.type = "password";

        botaoMostrarSenha.textContent = "Mostrar";

    }

});


/* MÁSCARA DO CELULAR */

campoCelular.addEventListener("input", function () {

    let numero = campoCelular.value.replace(/\D/g, "");

    numero = numero.substring(0, 11);

    if (numero.length > 10) {

        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 6) {

        numero = numero.replace(
            /^(\d{2})(\d{4})(\d{0,4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 2) {

        numero = numero.replace(
            /^(\d{2})(\d{0,5})$/,
            "($1) $2"
        );

    } else if (numero.length > 0) {

        numero = numero.replace(
            /^(\d*)$/,
            "($1"
        );

    }

    campoCelular.value = numero;

});


/* VALIDAÇÃO DO CADASTRO */

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    mensagem.textContent = "";

    const nome =
        document.getElementById("nome").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const senha = campoSenha.value;

    const celular =
        campoCelular.value.replace(/\D/g, "");

    const cidade =
        document.getElementById("cidade").value.trim();

    const estado =
        document.getElementById("estado").value;

    const termos =
        document.getElementById("aceitarTermos").checked;


    /* VERIFICAR NOME */

    if (nome.length < 3) {

        mensagem.textContent =
            "Digite seu nome completo.";

        return;

    }


    /* VERIFICAR CELULAR */

    if (celular.length < 10 || celular.length > 11) {

        mensagem.textContent =
            "Digite um número de celular válido.";

        return;

    }


    /* VERIFICAR SENHA */

    if (senha.length < 8) {

        mensagem.textContent =
            "A senha deve ter pelo menos 8 caracteres.";

        return;

    }

    if (!/[A-Za-z]/.test(senha) || !/[0-9]/.test(senha)) {

        mensagem.textContent =
            "A senha deve conter letras e números.";

        return;

    }


    /* VERIFICAR CIDADE E ESTADO */

    if (cidade.length < 2 || estado === "") {

        mensagem.textContent =
            "Informe sua cidade e seu estado.";

        return;

    }


    /* VERIFICAR TERMOS */

    if (!termos) {

        mensagem.textContent =
            "Você precisa aceitar os termos para continuar.";

        return;

    }


    /* CADASTRO VALIDADO */

    mensagem.textContent =
        "Formulário validado! Agora podemos conectar ao Supabase.";

    console.log("Cadastro validado:", {
        nome,
        email,
        celular,
        cidade,
        estado
    });

});