"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Odontologia Estética",
    desc: "Melhore a aparência do seu sorriso com procedimentos estéticos modernos e naturais.",
    items: ["Clareamento dental", "Lentes de contato", "Facetas"],
  },
  {
    title: "Limpeza e Prevenção",
    desc: "Mantenha a saúde bucal em dia com limpeza profissional e orientação personalizada.",
    items: ["Profilaxia", "Remoção de tártaro", "Aplicação de flúor"],
  },
  {
    title: "Ortodontia",
    desc: "Corrija o alinhamento dos dentes com aparelhos fixos, móveis ou invisíveis.",
    items: ["Aparelho fixo", "Aparelho invisível", "Contenção"],
  },
  {
    title: "Implantes Dentários",
    desc: "Recupere a função e a estética com implantes de titânio de alta qualidade.",
    items: ["Implante unitário", "Implante múltiplo", "Protocolo"],
  },
  {
    title: "Tratamento de Canal",
    desc: "Preserve seu dente natural com tratamento endodôntico preciso e indolor.",
    items: ["Canal simples", "Retratamento", "Microscopia"],
  },
  {
    title: "Próteses Dentárias",
    desc: "Restauração de dentes perdidos com próteses fixas ou removíveis.",
    items: ["Coroa", "Ponte fixa", "Prótese total"],
  },
  {
    title: "Odontopediatria",
    desc: "Cuidados odontológicos especiais para crianças em um ambiente lúdico e acolhedor.",
    items: ["Primeira consulta", "Prevenção infantil", "Selantes"],
  },
  {
    title: "Harmonização Facial",
    desc: "Procedimentos estéticos faciais para equilibrar a harmonia do seu rosto.",
    items: ["Botox", "Preenchimento", "Bioestimuladores"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} id="servicos" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
            Nossos serviços
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Soluções completas para sua saúde bucal
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Oferecemos um cardápio completo de serviços odontológicos para toda a
            família.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-zinc-100 bg-white p-6 transition-all hover:border-accent/20 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-zinc-500 mb-4 leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-1.5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-zinc-600"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="shrink-0"
                      aria-hidden="true"
                    >
                      <circle cx="7" cy="7" r="7" fill="#14b8a6" fillOpacity="0.15" />
                      <path
                        d="M4.5 7L6.5 9L9.5 5"
                        stroke="#14b8a6"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
