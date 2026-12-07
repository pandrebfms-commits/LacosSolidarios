/* Devance — widget de acessibilidade (ícone flutuante ♿ em todas as telas)
   Biblioteca: accessibility-widgets (https://www.npmjs.com/package/accessibility-widgets), GPL-3.0.
   Carregada do jsDelivr com versão fixa e SRI. Ao atualizar a versão, recalcule o hash:
     curl -s https://cdn.jsdelivr.net/npm/accessibility-widgets@<versão>/widget.js | openssl dgst -sha384 -binary | openssl base64 -A
   As preferências ficam no localStorage (mesma origem), então valem em todas as páginas. */
(function () {
    "use strict";

    var VERSION = "2.0.14";
    var SRC = "https://cdn.jsdelivr.net/npm/accessibility-widgets@" + VERSION + "/widget.js";
    var SRI = "sha384-4Llnt2HvQNF9unIk80zBvt0ZnofRUlBkQE8RILILsmmpWVigK2KO4fKvYQU32PYz";
    var LANG_KEY = "accessibilityWidgetLanguage"; // chave que o próprio widget usa

    if (document.getElementById("devance-a11y-script")) return; // evita carregar duas vezes

    // Português do Brasil por padrão. O widget já traz o "pt" embutido, mas escolhe o idioma pelo
    // navegador; sem isso, quem usa o navegador em inglês veria o painel em inglês. Se a pessoa
    // escolher outro idioma no painel, a escolha dela é respeitada.
    try {
        if (!localStorage.getItem(LANG_KEY)) localStorage.setItem(LANG_KEY, "pt");
    } catch (_) { /* armazenamento bloqueado: o widget cai no idioma do navegador */ }

    // Nomes das opções conforme o README / widget.js da versão fixada.
    window.ACCESSIBILITY_WIDGET_CONFIG = {
        // Funções ativas
        enableBiggerText: true,      // tamanho do texto (4 níveis: padrão, médio, grande, extra grande)
        enableHighContrast: true,    // alto contraste (3 níveis)
        enableColorFilter: true,     // protanopia, deuteranopia, tritanopia e escala de cinza
        enableDyslexiaFont: true,    // fonte para dislexia
        enableLineHeight: true,      // altura da linha
        enableTextSpacing: true,     // espaçamento de texto
        enablePauseAnimations: true, // parar animações
        enableBiggerCursor: true,    // cursor grande
        // Desativado conforme pedido
        enableVoiceControl: false,   // controle por voz

        // Ícone flutuante no canto inferior direito (acima da nav-mobile no celular)
        widgetPosition: { side: "right", right: "14px", bottom: "84px" },

        // Cores alinhadas ao roxo principal da plataforma com ícone branco de alto contraste
        colors: {
            primary: "#002da8",
            secondary: "#ffffff",
            optionBg: "#ffffff",
            optionText: "#101a33",
            optionIcon: "#101a33"
        },

        // Alvo de toque confortável (>= 44px)
        button: { size: "40px", borderRadius: "100px", iconSize: "20px", shadow: "0 4px 12px rgba(67, 24, 122, 0.28)" }
    };

    var s = document.createElement("script");
    s.id = "devance-a11y-script";
    s.src = SRC;
    s.integrity = SRI;
    s.crossOrigin = "anonymous";
    s.onload = function () {
        // O listener do widget (DOMContentLoaded) foi registrado antes deste, então roda antes.
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", refinarBotao);
        else refinarBotao();
    };
    s.onerror = function () { /* CDN fora do ar: o site segue funcionando sem o widget */ };
    document.head.appendChild(s);

    // O rótulo do botão vem do dicionário embutido do widget ("Menu de Acessibilidade") e a opção
    // `lang` não o substitui quando o idioma já existe lá. Ajustamos direto no botão (shadow DOM aberto).
    function refinarBotao() {
        var host = document.getElementById("snn-accessibility-widget-container");
        var btn = host && host.shadowRoot && host.shadowRoot.getElementById("snn-accessibility-button");
        if (!btn) return;
        var idioma = "pt";
        try { idioma = localStorage.getItem(LANG_KEY) || "pt"; } catch (_) { }
        if (idioma === "pt") btn.setAttribute("aria-label", "Abrir menu de acessibilidade");
        btn.setAttribute("aria-haspopup", "dialog");
    }
})();