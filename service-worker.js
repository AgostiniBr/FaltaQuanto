"use strict";

// FaltaQuanto - Cache e atualizações do PWA
const CACHE_NAME = "faltaquanto-v3";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./Css/style.css",
    "./Script/script.js",
    "./Images/logotipo.png",
    "./Images/icon-192.png",
    "./Images/icon-512.png"
];

// Guarda os arquivos necessários para uso offline
self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ARQUIVOS))
    );
});

// Ativa a nova versão somente após confirmação
self.addEventListener("message", (evento) => {
    if (evento.data?.type === "ATIVAR_ATUALIZACAO") {
        self.skipWaiting();
    }
});

// Remove versões antigas do cache
self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys()
            .then((nomes) => Promise.all(
                nomes
                    .filter((nome) =>
                        nome.startsWith("faltaquanto-") &&
                        nome !== CACHE_NAME
                    )
                    .map((nome) => caches.delete(nome))
            ))
            .then(() => self.clients.claim())
    );
});

// Busca na internet; se falhar, utiliza o cache
self.addEventListener("fetch", (evento) => {
    if (evento.request.method !== "GET") return;

    const url = new URL(evento.request.url);
    const escopo = new URL(self.registration.scope);

    if (
        url.origin !== escopo.origin ||
        !url.pathname.startsWith(escopo.pathname)
    ) {
        return;
    }

    evento.respondWith(
        fetch(evento.request)
            .catch(() => caches.match(evento.request))
    );
});