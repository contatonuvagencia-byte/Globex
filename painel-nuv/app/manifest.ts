import type { MetadataRoute } from "next";

// Faz o painel virar app: "Instalar" no computador ou "Adicionar à tela de início" no celular.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Painel NUV",
    short_name: "NUV",
    description: "Calendário, demandas, clientes, comercial e financeiro da NUV Agência",
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f5f5",
    theme_color: "#121212",
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icones/icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Calendário", url: "/calendario", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
      { name: "Demandas", url: "/demandas", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
      { name: "Financeiro", url: "/financeiro", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
    ],
  };
}
