"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cases = [
  {
    label: "Clareamento Dental",
    before:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=400&fit=crop&q=75",
    after:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=400&fit=crop&q=75",
  },
  {
    label: "Lentes de Contato",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=400&fit=crop&q=75",
    after:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=400&fit=crop&q=75",
  },
  {
    label: "Implante Dentário",
    before:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=400&fit=crop&q=75",
    after:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=400&fit=crop&q=75",
  },
];

export default function BeforeAfter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} id="antes-depois" className="bg-primary-light/50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
            Resultados
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Antes e depois
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Conheça alguns resultados dos nossos tratamentos. Imagens
            meramente ilustrativas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl overflow-hidden bg-white border border-zinc-100 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid grid-cols-2">
                <div className="aspect-square relative bg-zinc-100">
                  <img
                    src={c.before}
                    alt={`${c.label} - Antes`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Antes
                  </span>
                </div>
                <div className="aspect-square relative bg-primary-light/30">
                  <img
                    src={c.after}
                    alt={`${c.label} - Depois`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 rounded-md bg-teal/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Depois
                  </span>
                </div>
              </div>
              <div className="p-4 text-center">
                <span className="text-sm font-medium text-primary">
                  {c.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-zinc-400 text-center mt-6">
          * Resultados podem variar de paciente para paciente. Consulte um
          profissional para avaliação personalizada.
        </p>
      </div>
    </section>
  );
}
