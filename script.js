// ===============================
// ROYAL PETS SPA
// JavaScript Puro (Sem Framework)
// ===============================

// BLOQUEAR DATAS ANTERIORES
const campoData = document.getElementById("data");

if (campoData) {
    const hoje = new Date();

    // Formata para YYYY-MM-DD
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    const dataMinima = `${ano}-${mes}-${dia}`;

    campoData.min = dataMinima;
}


// MÁSCARA DE TELEFONE
const telefone = document.getElementById("telefone");

if (telefone) {

    telefone.addEventListener("input", function (e) {

        let valor = e.target.value.replace(/\D/g, "");

        // Limita a 11 números
        valor = valor.substring(0, 11);

        // (XX) XXXXX-XXXX
        if (valor.length > 10) {
            valor = valor.replace(
                /^(\d{2})(\d{5})(\d{0,4})$/,
                "($1) $2-$3"
            );
        }

        // (XX) XXXX-XXXX
        else if (valor.length > 6) {
            valor = valor.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                "($1) $2-$3"
            );
        }

        // (XX) XXXX
        else if (valor.length > 2) {
            valor = valor.replace(
                /^(\d{2})(\d+)/,
                "($1) $2"
            );
        }

        // (XX
        else if (valor.length > 0) {
            valor = valor.replace(
                /^(\d+)/,
                "($1"
            );
        }

        e.target.value = valor;
    });
}


// ENVIO DO FORMULÁRIO
const formulario = document.getElementById("formAgendamento");

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const campos = formulario.querySelectorAll(
            "input, select"
        );

        let valido = true;

        campos.forEach(campo => {

            if (campo.value.trim() === "") {
                valido = false;
            }

        });

        if (!valido) {

            alert(
                "Por favor, preencha todos os campos."
            );

            return;
        }

        alert(
            "🐾 Agendamento solicitado com sucesso!\n\n" +
            "Nossa equipe entrará em contato para confirmar o horário do seu pet."
        );

        formulario.reset();

        // Mantém a restrição da data após resetar
        if (campoData) {

            const hoje = new Date();

            const ano = hoje.getFullYear();
            const mes = String(
                hoje.getMonth() + 1
            ).padStart(2, "0");

            const dia = String(
                hoje.getDate()
            ).padStart(2, "0");

            campoData.min = `${ano}-${mes}-${dia}`;
        }

    });

}


// ANIMAÇÃO SUAVE AO ROLAR
const linksMenu = document.querySelectorAll(
    '.menu a'
);

linksMenu.forEach(link => {

    link.addEventListener("click", function () {

        const destino = this.getAttribute("href");

        const secao = document.querySelector(
            destino
        );

        if (secao) {

            secao.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


console.log(
    "Royal Pets Spa carregado com sucesso."
);