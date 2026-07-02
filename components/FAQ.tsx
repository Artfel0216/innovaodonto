"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const faqs = [
  {
    q: "Vocês atendem convênios?",
    a: "Sim, trabalhamos com os principais convênios odontológicos. Entre em contato para verificar se o seu plano é aceito.",
  },
  {
    q: "Como funciona a avaliação inicial?",
    a: "Na primeira consulta, realizamos um exame clínico detalhado, com anamnese completa e exames de imagem quando necessário, para elaborar o diagnóstico e o plano de tratamento personalizado.",
  },
  {
    q: "Quais formas de pagamento aceitam?",
    a: "Aceitamos dinheiro, cartões de crédito e débito (todas as bandeiras), PIX e parcelamento no cartão.",
  },
  {
    q: "O tratamento pode ser parcelado?",
    a: "Sim! Parcelamos seu tratamento no cartão de crédito em até 12 vezes sem juros. Consulte nossas condições.",
  },
  {
    q: "Como faço para remarcar minha consulta?",
    a: "Basta nos avisar com pelo menos 24 horas de antecedência pelo WhatsApp ou telefone. Remarcamos sem custos adicionais.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} id="faq" className="bg-primary-light/50 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Perguntas frequentes
          </h2>
          <p className="text-lg text-zinc-600">
            Tire suas principais dúvidas sobre nosso atendimento.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <details className="group rounded-2xl bg-white border border-zinc-100 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between cursor-pointer p-6 text-sm font-medium text-primary">
                  {faq.q}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 pt-0 text-sm text-zinc-500 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
