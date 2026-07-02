"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Entre em contato",
    desc: "Fale conosco pelo WhatsApp ou preencha o formulário de agendamento.",
  },
  {
    step: "02",
    title: "Agende sua avaliação",
    desc: "Escolha o melhor dia e horário para sua consulta inicial.",
  },
  {
    step: "03",
    title: "Realize a consulta",
    desc: "Venha para a clínica e receba um atendimento personalizado.",
  },
  {
    step: "04",
    title: "Receba seu plano",
    desc: "Após a avaliação, apresentamos o plano de tratamento ideal para você.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Como funciona o atendimento
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Simples, rápido e sem burocracia. Veja como é fácil cuidar do seu
            sorriso.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px border-t-2 border-dashed border-zinc-200" />
              )}
              <div className="relative flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-accent text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
