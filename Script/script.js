"use strict";

// ========================================
// 1. Referências da interface
// ========================================

const valorConta = document.getElementById("valorConta");
const taxa = document.getElementById("taxa");
const gorjeta = document.getElementById("gorjeta");
const usarTaxa = document.getElementById("usarTaxa");
const usarGorjeta = document.getElementById("usarGorjeta");
const campoTaxa = document.getElementById("campoTaxa");
const campoGorjeta = document.getElementById("campoGorjeta");
const pessoas = document.getElementById("pessoas");
const divisaoIgual = document.getElementById("divisaoIgual");
const listaPagamentos = document.getElementById("listaPagamentos");

const formatarMoeda = (centavos) =>
    (centavos / 100).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

// ========================================
// 2. Validação dos valores monetários
// ========================================

function limparDecimal(valor) {
    let texto = valor.replace(/\./g, ",");
    texto = texto.replace(/[^\d,]/g, "");

    const partes = texto.split(",");

    return partes.length > 1
        ? partes[0] + "," + partes.slice(1).join("").slice(0, 2)
        : partes[0];
}

function paraCentavos(texto) {
    if (!texto || !/^\d+(,\d{0,2})?$/.test(texto)) {
        return 0;
    }

    const partes = texto.split(",");
    const reais = Number(partes[0]);
    const centavos = Number((partes[1] || "").padEnd(2, "0"));

    const total = reais * 100 + centavos;
    return Number.isSafeInteger(total) ? total : 0;
}

function percentual(texto) {
    const valor = Number((texto || "0").replace(",", "."));
    return Number.isFinite(valor) ? Math.max(0, valor) : 0;
}

// ========================================
// 3. Pagamentos individuais
// ========================================

let proximoId = 1;

function adicionarPagamento(nome = "", valor = "") {
    const linha = document.createElement("div");
    linha.className = "pagamento";

    const nomeInput = document.createElement("input");
    nomeInput.type = "text";
	nomeInput.className = "nome-participante";
    nomeInput.placeholder = "Nome";
    nomeInput.setAttribute("aria-label", "Nome do participante");
    nomeInput.value = nome;

    const valorInput = document.createElement("input");
    valorInput.type = "text";
    valorInput.inputMode = "decimal";
    valorInput.placeholder = "Valor pago";
    valorInput.setAttribute("aria-label", "Valor pago em reais");
    valorInput.className = "valor-pago";
    valorInput.value = valor;

    const remover = document.createElement("button");
    remover.type = "button";
    remover.className = "remover";
    remover.textContent = "Remover";
    remover.setAttribute("aria-label", "Remover pagamento " + proximoId);

    proximoId++;

    remover.addEventListener("click", () => {
        linha.remove();
        calcular();
    });

    valorInput.addEventListener("input", () => {
        valorInput.value = limparDecimal(valorInput.value);
        calcular();
    });
	
	nomeInput.addEventListener("input", calcular);
	
    linha.append(nomeInput, valorInput, remover);
    listaPagamentos.appendChild(linha);

    calcular();
}

// ========================================
// 4. Cálculo principal
// ========================================

function calcular() {
    const conta = paraCentavos(valorConta.value);
    
	const gorjetaExtra = usarGorjeta.checked
    ? paraCentavos(gorjeta.value)
    : 0;

	const taxaPercentual = usarTaxa.checked
    ? Math.min(100, percentual(taxa.value))
    : 0;

    // Arredondamento da taxa para centavos
    const taxaCentavos = Math.round(
        conta * taxaPercentual / 100
    );

    const total = conta + taxaCentavos + gorjetaExtra;

    let pago = 0;

    document.querySelectorAll(".valor-pago").forEach((campo) => {
        pago += paraCentavos(campo.value);
    });

    const falta = total - pago;

	// Resumo dos participantes que informaram pagamentos
	const resumoParticipantes =
		document.getElementById("resumoParticipantes");

	resumoParticipantes.replaceChildren();

	document.querySelectorAll(".pagamento").forEach((linha, indice) => {

		const campoNome = linha.querySelector(".nome-participante");
		const campoValor = linha.querySelector(".valor-pago");

		const nome = campoNome.value.trim() ||
			`Participante ${indice + 1}`;

		const valor = paraCentavos(campoValor.value);

		if (valor > 0) {
			const item = document.createElement("li");

			const nomeElemento = document.createElement("span");
			nomeElemento.textContent = nome;

			const valorElemento = document.createElement("strong");
			valorElemento.textContent = formatarMoeda(valor);

			item.append(nomeElemento, valorElemento);
			resumoParticipantes.appendChild(item);
		}
	});

    document.getElementById("resumoConta").textContent =
        formatarMoeda(conta);

    document.getElementById("resumoTaxa").textContent =
        formatarMoeda(taxaCentavos);

    document.getElementById("resumoGorjeta").textContent =
        formatarMoeda(gorjetaExtra);

    document.getElementById("totalGeral").textContent =
        formatarMoeda(total);

    document.getElementById("totalPago").textContent =
        formatarMoeda(pago);

    const labelFalta = document.getElementById("labelFalta");
    const valorFalta = document.getElementById("valorFalta");

    const mensagemSaldo = document.getElementById("mensagemSaldo");
	const painelSaldo = document.getElementById("painelSaldo");

	painelSaldo.classList.remove(
		"saldo-pendente",
		"saldo-quitado",
		"saldo-excedente"
	);

	if (total === 0) {
		labelFalta.textContent = "Ainda falta pagar";
		valorFalta.textContent = "R$ 0,00";

		mensagemSaldo.textContent =
			"Informe o valor da conta para começar.";

	} else if (falta > 0) {
		labelFalta.textContent = "Ainda falta pagar";
		valorFalta.textContent = formatarMoeda(falta);

		mensagemSaldo.textContent =
			`Faltam ${formatarMoeda(falta)} para fechar a conta!`;

		painelSaldo.classList.add("saldo-pendente");

	} else if (falta === 0) {
		labelFalta.textContent = "Saldo restante";
		valorFalta.textContent = "R$ 0,00";

		mensagemSaldo.textContent =
			"Conta fechada! Todo mundo contribuiu!";

		painelSaldo.classList.add("saldo-quitado");

	} else {
		labelFalta.textContent = "Valor pago a mais";
		valorFalta.textContent = formatarMoeda(Math.abs(falta));

		mensagemSaldo.textContent =
			`Sobram ${formatarMoeda(Math.abs(falta))}. ` +
			"Hora de conferir o troco!";

		painelSaldo.classList.add("saldo-excedente");
	}

    // Divisao exata, distribuindo os centavos restantes
    const quantidade = Math.min(
        100,
        Math.max(1, Math.trunc(Number(pessoas.value) || 1))
    );

    const areaDivisao = document.getElementById("areaDivisao");
    areaDivisao.hidden = !divisaoIgual.checked;

    const base = Math.floor(total / quantidade);
    const resto = total % quantidade;

    let texto = "";

    if (resto === 0) {
        texto = `${quantidade} pessoa(s): ${formatarMoeda(base)} cada`;
    } else {
        texto =
            `${resto} pessoa(s): ${formatarMoeda(base + 1)}\n` +
            `${quantidade - resto} pessoa(s): ${formatarMoeda(base)}`;
    }

    const valorPorPessoa = document.getElementById("valorPorPessoa");
    valorPorPessoa.textContent = texto;
    valorPorPessoa.style.whiteSpace = "pre-line";
}

// ========================================
// 5. Controles opcionais
// ========================================

	function atualizarAdicionais() {
		campoTaxa.hidden = !usarTaxa.checked;
		campoGorjeta.hidden = !usarGorjeta.checked;

		calcular();
	}

	usarTaxa.addEventListener("change", atualizarAdicionais);
	usarGorjeta.addEventListener("change", atualizarAdicionais);


// ========================================
// 6. Eventos da calculadora
// ========================================

[valorConta, taxa, gorjeta].forEach((campo) => {
    campo.addEventListener("input", () => {
        campo.value = limparDecimal(campo.value);

        if (campo === taxa && percentual(campo.value) > 100) {
            campo.value = "100";
        }

        calcular();
    });
});

pessoas.addEventListener("input", calcular);
divisaoIgual.addEventListener("change", calcular);

document.getElementById("adicionarPagamento")
    .addEventListener("click", () => adicionarPagamento());

document.getElementById("limparTudo")
    .addEventListener("click", () => {
        valorConta.value = "";
        taxa.value = "";
        gorjeta.value = "";
        limparDadosCompartilhamento();
        usarTaxa.checked = false;
        usarGorjeta.checked = false;
        campoTaxa.hidden = true;
        campoGorjeta.hidden = true;
        pessoas.value = "4";
        divisaoIgual.checked = true;

        listaPagamentos.innerHTML = "";
        proximoId = 1;

        adicionarPagamento();
        calcular();
    });

// Estado inicial
adicionarPagamento();
calcular();
atualizarAdicionais();


// ========================================
// 7. Registro e atualização do PWA
// ========================================

if ("serviceWorker" in navigator) {
    const aviso = document.getElementById("avisoAtualizacao");
    const atualizarAgora = document.getElementById("atualizarAgora");
    const atualizarDepois = document.getElementById("atualizarDepois");

    let workerAguardando = null;
    let atualizando = false;

    function mostrarAtualizacao(worker) {
        workerAguardando = worker;
        aviso.hidden = false;
    }

    function acompanharInstalacao(registro) {
        const novoWorker = registro.installing;
        if (!novoWorker) return;

        novoWorker.addEventListener("statechange", () => {
            if (
                novoWorker.state === "installed" &&
                navigator.serviceWorker.controller
            ) {
                mostrarAtualizacao(registro.waiting || novoWorker);
            }
        });
    }

    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./service-worker.js")
            .then((registro) => {
                if (
                    registro.waiting &&
                    navigator.serviceWorker.controller
                ) {
                    mostrarAtualizacao(registro.waiting);
                }

                registro.addEventListener("updatefound", () => {
                    acompanharInstalacao(registro);
                });

                registro.update().catch(console.error);
            })
            .catch((erro) => {
                console.error("Erro no Service Worker:", erro);
            });
    });

    atualizarAgora.addEventListener("click", () => {
        if (!workerAguardando) return;

        atualizando = true;
        atualizarAgora.disabled = true;

        workerAguardando.postMessage({
            type: "ATIVAR_ATUALIZACAO"
        });
    });

    atualizarDepois.addEventListener("click", () => {
        aviso.hidden = true;
    });

    navigator.serviceWorker.addEventListener(
        "controllerchange",
        () => {
            if (atualizando) {
                window.location.reload();
            }
        }
    );
}

// ========================================
// 8. Compartilhamento do aplicativo
// ========================================

const compartilharApp = document.getElementById("compartilharApp");
const statusCompartilhamento =
    document.getElementById("statusCompartilhamento");

const linkApp = "https://agostinibr.github.io/FaltaQuanto/";

compartilharApp.addEventListener("click", async () => {
    const dados = {
        title: "FaltaQuanto",
        text: "Conheça o FaltaQuanto! Divida contas e descubra quanto ainda falta pagar.",
        url: linkApp
    };

    if (navigator.share) {
        try {
            await navigator.share(dados);
            return;
        } catch (erro) {
            if (erro.name === "AbortError") return;
        }
    }

    try {
        await navigator.clipboard.writeText(linkApp);
        statusCompartilhamento.textContent =
            "Link copiado! Compartilhe com seus amigos.";
    } catch (erro) {
        window.prompt("Copie o link do aplicativo:", linkApp);
    }
});

// ========================================
// 9. Instalação do PWA - Android e iOS
// ========================================

const instalarApp = document.getElementById("instalarApp");
const areaInstalacao = document.getElementById("areaInstalacao");
const statusInstalacao = document.getElementById("statusInstalacao");

let eventoInstalacao = null;

function aplicativoInstalado() {
    return window.matchMedia("(display-mode: standalone)").matches ||
           window.navigator.standalone === true;
}

if (aplicativoInstalado()) {
    areaInstalacao.hidden = true;
}

// O Chrome disponibiliza a instalacao nativa
window.addEventListener("beforeinstallprompt", (evento) => {
    evento.preventDefault();
    eventoInstalacao = evento;

    if (!aplicativoInstalado()) {
        areaInstalacao.hidden = false;
    }
});

// Clique no botao Instalar aplicativo
instalarApp.addEventListener("click", async () => {
    if (eventoInstalacao) {
        const evento = eventoInstalacao;
        eventoInstalacao = null;

        try {
            await evento.prompt();
            const escolha = await evento.userChoice;

            statusInstalacao.textContent =
                escolha.outcome === "accepted"
                    ? "Instalacao solicitada!"
                    : "Voce pode instalar quando desejar.";
        } catch (erro) {
            statusInstalacao.textContent =
                "Use o menu do navegador para instalar.";
        }

    } else {
        const ehIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

        statusInstalacao.textContent = ehIOS
            ? "No Safari, toque em Compartilhar, escolha " +
              "'Adicionar à Tela de Início' e confirme em Adicionar."
            : "No Chrome, abra o menu de tres pontos e escolha " +
              "'Instalar app' ou 'Adicionar a tela inicial'.";
    }
});

// Esconde o botao apos a instalacao
window.addEventListener("appinstalled", () => {
    eventoInstalacao = null;
    areaInstalacao.hidden = true;
});

// ========================================
// 10. Compartilhamento do resumo da conta
//     Pix e localização são opcionais; nada é salvo.
// ========================================
const whatsDestino = document.getElementById("whatsDestino");
const incluirPix = document.getElementById("incluirPix");
const campoPix = document.getElementById("campoPix");
const chavePix = document.getElementById("chavePix");
const incluirLocalizacao = document.getElementById("incluirLocalizacao");
const obterLocalizacao = document.getElementById("obterLocalizacao");
const statusLocalizacao = document.getElementById("statusLocalizacao");
const statusEnvio = document.getElementById("statusEnvio");
const enviarResumo = document.getElementById("enviarResumo");

let localizacaoObtida = null;
let pedidoLocalizacao = 0;

// O WhatsApp aceita números em formato internacional, sem pontuação.
whatsDestino.addEventListener("input", () => {
    whatsDestino.value = whatsDestino.value.replace(/\D/g, "").slice(0, 13);
});

incluirPix.addEventListener("change", () => {
    campoPix.hidden = !incluirPix.checked;
    statusEnvio.textContent = "";
});

incluirLocalizacao.addEventListener("change", () => {
    pedidoLocalizacao++;
    localizacaoObtida = null;
    statusLocalizacao.textContent = "";
    obterLocalizacao.hidden = !incluirLocalizacao.checked;
    obterLocalizacao.disabled = false;
});

// Só solicita GPS após clique explícito; uma recusa não impede o envio.
obterLocalizacao.addEventListener("click", () => {
    if (!navigator.geolocation) {
        statusLocalizacao.textContent = "Localização indisponível neste dispositivo.";
        return;
    }

    const pedidoAtual = ++pedidoLocalizacao;
    localizacaoObtida = null;
    obterLocalizacao.disabled = true;
    statusLocalizacao.textContent = "Obtendo localização...";

    navigator.geolocation.getCurrentPosition(
        (posicao) => {
            if (pedidoAtual !== pedidoLocalizacao || !incluirLocalizacao.checked) return;
            localizacaoObtida = {
                latitude: posicao.coords.latitude.toFixed(6),
                longitude: posicao.coords.longitude.toFixed(6)
            };
            statusLocalizacao.textContent = "Localização obtida. Confira antes de enviar.";
            obterLocalizacao.disabled = false;
        },
        () => {
            if (pedidoAtual !== pedidoLocalizacao) return;
            localizacaoObtida = null;
            statusLocalizacao.textContent = "Não foi possível obter a localização. Você pode enviar sem ela.";
            obterLocalizacao.disabled = false;
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
});

// Reseta os dados opcionais ao iniciar uma nova conta.
function limparDadosCompartilhamento() {
    pedidoLocalizacao++;
    localizacaoObtida = null;
    whatsDestino.value = "";
    chavePix.value = "";
    incluirPix.checked = false;
    campoPix.hidden = true;
    incluirLocalizacao.checked = false;
    obterLocalizacao.hidden = true;
    obterLocalizacao.disabled = false;
    statusLocalizacao.textContent = "";
    statusEnvio.textContent = "";
}

// Prepara o texto com os valores atuais, sem alterar os cálculos da tela.
function montarResumoWhatsApp() {
    const conta = paraCentavos(valorConta.value);
    const taxaPercentual = usarTaxa.checked ? Math.min(100, percentual(taxa.value)) : 0;
    const taxaCentavos = Math.round(conta * taxaPercentual / 100);
    const gorjetaExtra = usarGorjeta.checked ? paraCentavos(gorjeta.value) : 0;
    const total = conta + taxaCentavos + gorjetaExtra;

    const linhasPagamentos = Array.from(listaPagamentos.querySelectorAll(".pagamento"));
    let recebido = 0;
    const pagamentos = [];

    linhasPagamentos.forEach((linha, indice) => {
        const nome = linha.querySelector(".nome-participante").value.trim() ||
            `Participante ${indice + 1}`;
        const valor = paraCentavos(linha.querySelector(".valor-pago").value);
        if (valor > 0) {
            recebido += valor;
            pagamentos.push(`${nome}: ${formatarMoeda(valor)}`);
        }
    });

    const agora = new Date();
    const data = agora.toLocaleDateString("pt-BR");
    const hora = agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const restante = total - recebido;

    const linhas = [
        "*FaltaQuanto | Resumo da conta*",
        `Data e hora: ${data} ${hora}`,
        "",
        `Conta original: ${formatarMoeda(conta)}`,
        `Taxa de serviço: ${formatarMoeda(taxaCentavos)}`,
        `Gorjeta extra: ${formatarMoeda(gorjetaExtra)}`,
        `*Total geral: ${formatarMoeda(total)}*`,
        "",
        "*Pagamentos*",
        ...(pagamentos.length ? pagamentos : ["Nenhum pagamento registrado"]),
        "",
        `Total recebido: ${formatarMoeda(recebido)}`,
        restante > 0 ? `*Falta pagar: ${formatarMoeda(restante)}*` :
        restante === 0 ? "*Conta fechada!*" :
        `*Pago a mais: ${formatarMoeda(-restante)}*`
    ];

    if (incluirPix.checked && chavePix.value.trim()) {
        linhas.push("", "*Chave Pix para acerto*", chavePix.value.trim());
    }

    if (incluirLocalizacao.checked && localizacaoObtida) {
        const { latitude, longitude } = localizacaoObtida;
        const mapa = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(`${latitude},${longitude}`);
        linhas.push("", "*Localização informada*", `Latitude: ${latitude}`,
            `Longitude: ${longitude}`, mapa);
    }

    return linhas.join("\n");
}

// Abre a conversa com a mensagem preenchida; o usuário confirma o envio.
enviarResumo.addEventListener("click", () => {
    const conta = paraCentavos(valorConta.value);
    if (conta <= 0) {
        statusEnvio.textContent = "Informe primeiro um valor de conta maior que zero.";
        valorConta.focus();
        return;
    }

    let numero = whatsDestino.value.replace(/\D/g, "");
    if (numero.length === 10 || numero.length === 11) numero = "55" + numero;
    if (!/^55\d{10,11}$/.test(numero)) {
        statusEnvio.textContent = "Informe um número brasileiro com DDD (10 ou 11 dígitos).";
        whatsDestino.focus();
        return;
    }

    if (incluirPix.checked && !chavePix.value.trim()) {
        statusEnvio.textContent = "Informe a chave Pix ou desmarque essa opção.";
        chavePix.focus();
        return;
    }

    if (incluirLocalizacao.checked && !localizacaoObtida) {
        statusEnvio.textContent = "Obtenha a localização ou desmarque a opção para enviar sem ela.";
        return;
    }

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(montarResumoWhatsApp())}`;
    statusEnvio.textContent = "O WhatsApp será aberto para confirmar o envio.";
    window.open(url, "_blank", "noopener,noreferrer");
});
