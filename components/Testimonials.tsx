"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    name: "Maria Silva",
    text: "Excelente atendimento! Equipe extremamente atenciosa e profissional. Meu tratamento superou todas as expectativas.",
    rating: 5,
  },
  {
    name: "João Santos",
    text: "Minha experiência com o tratamento foi incrível. O ambiente é muito acolhedor e os profissionais são muito competentes.",
    rating: 5,
  },
  {
    name: "Ana Oliveira",
    text: "Sempre tive medo de dentista, mas a equipe da InnovaOdonto me fez sentir totalmente segura. Recomendo de olhos fechados!",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} id="depoimentos" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            A satisfação dos nossos pacientes é o nosso maior reconhecimento.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-zinc-100 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg
                    key={i}
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="#f59e0b"
                    aria-hidden="true"
                  >
                    <path d="M10 1l2.39 4.84L18 6.61l-4 3.89.94 5.5L10 13.5l-4.94 2.5.94-5.5-4-3.89 5.61-.76L10 1z" />
                  </svg>
                ))}
              </div>
              <p className="text-zinc-600 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <span className="font-medium text-primary text-sm">
                  {t.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
