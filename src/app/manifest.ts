import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Adryelweb",
    short_name: "Adryel Web",
    description:
      "Soluções digitais sob medida para o seu negócio: sistemas de gestão, lojas virtuais, CRM, automação de atendimento e sites.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4efe4",
    theme_color: "#d9461f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
