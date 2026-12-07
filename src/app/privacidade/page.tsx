import type { Metadata } from "next";
import Link from "next/link";
import FloatingWhatsappButton from "@/components/FloatingWhatsappButton";
import SmartNavbar from "@/components/SmartNavbar";

const whatsappNumber = "5585984414455";
const whatsappText = encodeURIComponent(
  "Olá! Quero conversar sobre uma solução para o meu negócio.",
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
const whatsappContactUrl = `https://wa.me/${whatsappNumber}`;

export const metadata: Metadata = {
  title: {
    absolute: "Política de Privacidade | Adryel Web",
  },
  description:
    "Política de Privacidade da Adryel Web: como coletamos, usamos e protegemos os dados de quem visita o site ou preenche formulários de contato.",
  alternates: {
    canonical: "/privacidade",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacidadePage() {
  return (
    <>
      <div data-nav-theme="light">
        <SmartNavbar whatsappUrl={whatsappUrl} />
      </div>

      <main data-nav-theme="light" className="bg-[#F5F3EF] px-6 pb-24 pt-28 md:pt-36">
        <div className="mx-auto max-w-3xl font-[family-name:var(--font-poppins)]">
          <h1 className="text-3xl font-semibold leading-tight text-gray-900 md:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-[#4B5563]">
            Adryel Web — última atualização: 27 de julho de 2026
          </p>

          <div className="mt-10 space-y-10">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                1. Quem somos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Este site (adryelweb.com.br) é operado por Adryel Web, doravante
                &ldquo;nós&rdquo;. Esta Política de Privacidade explica como
                coletamos, usamos, armazenamos e protegemos os dados pessoais de
                quem visita este site ou preenche nossos formulários de contato,
                inclusive os formulários de cadastro exibidos em anúncios no
                Facebook e Instagram.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                2. Quais dados coletamos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Quando você preenche um formulário de contato (no site ou em um
                anúncio), podemos coletar:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] md:text-base">
                <li>Nome completo</li>
                <li>E-mail</li>
                <li>Telefone / WhatsApp</li>
                <li>
                  Informações que você nos enviar espontaneamente, como
                  mensagens ou detalhes sobre seu negócio
                </li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Também podemos coletar automaticamente dados de navegação (como
                páginas visitadas e origem do acesso) por meio de cookies e
                ferramentas de análise, como o Facebook Pixel.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                3. Para que usamos seus dados
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Usamos os dados coletados exclusivamente para:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] md:text-base">
                <li>Entrar em contato com você sobre os serviços da Adryel Web</li>
                <li>Apresentar propostas e orçamentos</li>
                <li>Melhorar nossos anúncios e a experiência no site</li>
                <li>Cumprir obrigações legais, quando aplicável</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Não vendemos nem compartilhamos seus dados pessoais com
                terceiros para fins de marketing de outras empresas.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                4. Compartilhamento de dados
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Seus dados podem ser processados por prestadores de serviço que
                nos ajudam a operar o negócio (por exemplo, ferramentas de
                e-mail, CRM ou agendamento), sempre sob obrigação de
                confidencialidade. Quando você preenche um formulário de
                cadastro em um anúncio do Facebook ou Instagram, a Meta também
                processa esses dados conforme sua própria política de
                privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                5. Seus direitos (LGPD)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                De acordo com a Lei Geral de Proteção de Dados (Lei nº
                13.709/2018), você tem direito a:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] md:text-base">
                <li>Confirmar a existência de tratamento dos seus dados</li>
                <li>Acessar, corrigir ou atualizar seus dados</li>
                <li>Solicitar a exclusão dos seus dados</li>
                <li>Revogar o consentimento a qualquer momento</li>
                <li>Solicitar a portabilidade dos seus dados</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Para exercer qualquer um desses direitos, entre em contato pelo
                WhatsApp{" "}
                <Link
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0978E4] underline underline-offset-2 hover:text-[#053a6e]"
                >
                  (85) 98441-4455
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                6. Armazenamento e segurança
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Adotamos medidas técnicas e organizacionais razoáveis para
                proteger seus dados contra acesso não autorizado, perda ou uso
                indevido. Mantemos seus dados apenas pelo tempo necessário para
                as finalidades descritas nesta política ou conforme exigido por
                lei.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                7. Cookies
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Este site pode usar cookies e tecnologias semelhantes para
                melhorar sua experiência e medir o desempenho de campanhas
                publicitárias. Você pode desativar cookies nas configurações do
                seu navegador, mas isso pode afetar algumas funcionalidades do
                site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                8. Alterações nesta política
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Podemos atualizar esta Política de Privacidade periodicamente.
                A versão mais recente estará sempre disponível nesta página.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
                9. Contato
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] md:text-base">
                Dúvidas sobre esta política ou sobre o tratamento dos seus
                dados podem ser enviadas para o WhatsApp{" "}
                <Link
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0978E4] underline underline-offset-2 hover:text-[#053a6e]"
                >
                  (85) 98441-4455
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <FloatingWhatsappButton whatsappUrl={whatsappUrl} />
    </>
  );
}
