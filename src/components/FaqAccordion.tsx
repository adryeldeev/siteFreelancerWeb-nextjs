"use client";

import { useState } from "react";
import { FaPlus, FaXmark } from "react-icons/fa6";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "Que tipo de solução vocês criam?",
    answer:
      "Sistemas de gestão, lojas virtuais, CRM, automação de atendimento no WhatsApp e sites. No diagnóstico, entendemos qual faz sentido para o seu negócio.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Depende da solução. O prazo fica definido na proposta, antes de começar.",
  },
  {
    question: "Preciso entender de tecnologia?",
    answer:
      "Não. Cuidamos da parte técnica e entregamos tudo pronto para usar, com orientação para você e sua equipe.",
  },
  {
    question: "Vocês atendem fora de Fortaleza?",
    answer:
      "Sim, atendemos empresas de todo o Brasil, com reuniões online.",
  },
  {
    // TODO: confirmar com Adryel (a condição de pagamento vale para todos os tipos de projeto?)
    question: "Como funciona o pagamento?",
    answer: "50% no início e 50% na entrega, com contrato.",
  },
  {
    // TODO: confirmar com Adryel (primeiro mês de ajustes incluso e oferta de manutenção/suporte)
    question: "E depois da entrega?",
    answer:
      "O primeiro mês de ajustes é por nossa conta, e depois oferecemos manutenção e suporte.",
  },
];

export default function FaqAccordion() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  return (
    <section id="faq" data-nav-theme="dark" className="bg-black px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl font-[family-name:var(--font-poppins)]">
        <h2 className="mb-8 text-2xl font-semibold leading-tight text-white md:mb-10 md:text-4xl">
          Perguntas frequentes
        </h2>
        {faqItems.map((item, index) => {
          const isOpen = openItems.includes(index);

          return (
            <article key={item.question} className="border-b border-white/10 py-9 md:py-10">
              <div className="grid grid-cols-[40px_1fr_auto] gap-6 md:grid-cols-[60px_1fr_auto] md:gap-8">
                <span className="pt-1 text-xl font-semibold text-white md:text-3xl">{index + 1}</span>

                <div>
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="cursor-pointer text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <h3 className="text-xl font-semibold leading-tight text-white md:text-4xl">
                      {item.question}
                    </h3>
                  </button>

                  {isOpen && (
                    <p
                      id={`faq-answer-${index}`}
                      className="mt-4 max-w-4xl text-base leading-relaxed text-[#9CA3AF] md:mt-5 md:text-2xl"
                    >
                      {item.answer}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="cursor-pointer self-start text-white/90"
                  aria-label={isOpen ? `Fechar pergunta ${index + 1}` : `Abrir pergunta ${index + 1}`}
                >
                  {isOpen ? <FaXmark size={20} /> : <FaPlus size={20} />}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
