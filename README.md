<div align="center">

<img src="Images/logotipo.png" alt="Logotipo FaltaQuanto" width="220">

# 🍕 Falta Quanto?

### A conta chegou. Vamos fechar juntos! ☀️

**Divida despesas, acompanhe pagamentos e descubra quanto ainda falta, sem complicação.**

[🚀 Abrir o FaltaQuanto](https://agostinibr.github.io/FaltaQuanto/) · [💻 Repositório](https://github.com/AgostiniBr/FaltaQuanto)

</div>

---

## 💛 Sobre o projeto

O **FaltaQuanto** é um aplicativo web leve para organizar contas compartilhadas entre amigos, família ou colegas. Ele calcula a divisão, registra contribuições individuais e atualiza o saldo em tempo real, inclusive quando alguém paga a mais.

Com uma identidade visual inspirada no verão, o projeto foi pensado para funcionar bem no celular e também poder ser instalado como **PWA (Progressive Web App)**.

## ✨ Funcionalidades

- 💰 **Cálculo da conta:** informe o valor original e a quantidade de participantes.
- 🧮 **Divisão com centavos:** distribui os valores sem perder centavos no arredondamento.
- 🧾 **Taxa de serviço opcional:** ative e informe o percentual desejado.
- 🎁 **Gorjeta extra opcional:** acrescente um valor em reais, separadamente.
- 👥 **Pagamentos individuais:** registre nomes e valores pagos.
- 📊 **Saldo dinâmico:** veja o total recebido, o que falta pagar ou o excedente.
- 🔄 **Nova conta:** reinicie os dados para começar outro fechamento.
- 📤 **Compartilhar aplicativo:** envie o link do FaltaQuanto pelo compartilhamento do dispositivo ou copie-o.
- 💬 **Resumo pelo WhatsApp:** prepare uma mensagem com os dados da conta e abra o WhatsApp para confirmar o envio.
- 🔑 **Chave Pix opcional:** inclua a chave no texto da mensagem, sem processar pagamentos.
- 📍 **Localização opcional:** adicione um link de mapa após conceder permissão de localização.
- 📱 **Instalação PWA:** experiência de aplicativo em dispositivos e navegadores compatíveis, com instruções para iOS.
- 📴 **Suporte offline:** disponibilizado pelo Service Worker para os recursos armazenados em cache.

## 🧭 Como usar

1. Digite o **valor original** da conta.
2. Se desejar, ative **taxa de serviço** e/ou **gorjeta extra**.
3. Informe o **número de pessoas** para consultar a divisão.
4. Registre os pagamentos de cada participante.
5. Acompanhe o **total recebido** e o **saldo restante**.
6. Se quiser enviar o fechamento, preencha o WhatsApp de destino, marque Pix e/ou localização e toque no botão de envio. **Confira a mensagem antes de enviá-la.**

> **Exemplo:** em uma conta de R$ 150,00, se Ana pagou R$ 60,00 e Bruno R$ 40,00, ainda faltam **R$ 50,00**. Exemplo sem taxa ou gorjeta.

## 📱 Instalar no celular

- **Android:** abra o site em um navegador compatível e use **Instalar aplicativo** quando a opção estiver disponível. Também é possível encontrar a instalação no menu do navegador.
- **iPhone/iPad:** abra no Safari, use **Compartilhar** e procure **Adicionar à Tela de Início**.

A disponibilidade de instalação e de funcionamento offline depende do navegador e dos arquivos já armazenados em cache.

## 🛠️ Tecnologias

- **HTML5** para a estrutura.
- **CSS3** para o layout responsivo e as cores de verão.
- **JavaScript puro** para os cálculos, eventos e compartilhamento.
- **Web App Manifest** para os metadados de instalação.
- **Service Worker** para cache e gerenciamento de atualizações.
- **GitHub Pages** para publicação estática.

Sem framework, banco de dados ou integração bancária.

## 📁 Estrutura do projeto

```text
FaltaQuanto/
├── index.html
├── manifest.json
├── service-worker.js
├── Css/
│   └── style.css
├── Script/
│   └── script.js
├── Images/
│   ├── logotipo.png
│   ├── icon-192.png
│   └── icon-512.png
└── README.md
```

## 💻 Executar localmente

Clone o repositório:

```bash
git clone https://github.com/AgostiniBr/FaltaQuanto.git
cd FaltaQuanto
```

Sirva a pasta por um servidor local, por exemplo com Python:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000/` no navegador. Para testar Service Worker e instalação, utilize `localhost` ou HTTPS; abrir `index.html` diretamente via `file://` não é suficiente.

## 🔒 Privacidade e cuidados

- Os cálculos são realizados no navegador.
- A chave Pix é **somente texto** na mensagem compartilhada; o aplicativo não realiza transferências.
- A localização depende de autorização e só deve ser incluída quando o usuário desejar.
- O WhatsApp abre a mensagem preenchida; **o envio é confirmado pelo usuário**.
- Confira destinatário, valores, chave Pix e localização antes de compartilhar.

## 🔄 Atualizações do PWA

Ao publicar alterações nos arquivos em cache, atualize a versão de `CACHE_NAME` no `service-worker.js` e teste a instalação/atualização antes do próximo commit. O comportamento efetivo depende da lógica do Service Worker e do navegador.

## 🧪 Checklist antes de publicar

- [ ] Conta original, taxa e gorjeta calculadas corretamente.
- [ ] Divisão e pagamentos individuais sem diferença de centavos.
- [ ] Saldo pendente, quitado e excedente exibidos corretamente.
- [ ] Botão **Nova conta** limpa os dados.
- [ ] Compartilhamento do aplicativo funciona.
- [ ] Mensagem do WhatsApp contém os valores corretos.
- [ ] Pix e localização só aparecem quando solicitados.
- [ ] Instalação e atualização do PWA testadas em navegador compatível.
- [ ] Layout conferido no celular.

## 👨‍💻 Projeto

Desenvolvido por **AgostiniBr**, com apoio do **Microsoft Copilot**.

Feito para transformar o clássico **“quanto falta?”** em uma resposta rápida e clara. 🍕💛
