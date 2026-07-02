"use client";

import { useState, type FormEvent, useRef, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Mantido fora do componente para evitar recriação em novos renders (Performance)
const interests = [
  { label: "Odontologia Estética", icon: "✨" },
  { label: "Limpeza e Prevenção", icon: "🦷" },
  { label: "Ortodontia", icon: "😁" },
  { label: "Implantes Dentários", icon: "🔩" },
  { label: "Tratamento de Canal", icon: "⚕️" },
  { label: "Próteses Dentárias", icon: "🦷" },
  { label: "Odontopediatria", icon: "👶" },
  { label: "Harmonização Facial", icon: "💆" },
  { label: "Outro", icon: "💬" },
];

type Props = {
  onSuccess?: () => void;
};

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

// Sub-componente memorizado para evitar re-renders desnecessários da lista de erros
const FieldError = memo(({ error }: { error?: string }) => (
  <AnimatePresence mode="wait">
    {error && (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-1.5 text-xs font-semibold text-red-500 pt-2 pl-1"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        {error}
      </motion.p>
    )}
  </AnimatePresence>
));
FieldError.displayName = "FieldError";

// Variantes otimizadas para GPU (Glassmorphism Interativo)
const inputVariants = {
  idle: { borderColor: "rgba(255, 255, 255, 0.4)", backgroundColor: "rgba(255, 255, 255, 0.3)" },
  focus: { borderColor: "rgba(2, 132, 199, 0.6)", backgroundColor: "rgba(255, 255, 255, 0.7)", boxShadow: "0 0 20px 0 rgba(2, 132, 199, 0.15)" },
  filled: { borderColor: "rgba(20, 184, 166, 0.4)", backgroundColor: "rgba(255, 255, 255, 0.5)" },
  error: { borderColor: "rgba(239, 68, 68, 0.5)", backgroundColor: "rgba(254, 242, 242, 0.4)", boxShadow: "0 0 15px 0 rgba(239, 68, 68, 0.1)" },
};

export default function LeadForm({ onSuccess }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<Record<string, boolean>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const formRef = useRef<HTMLFormElement>(null);

  const nameFilled = name.trim().length > 0;
  const phoneFilled = phone.replace(/\D/g, "").length >= 10;
  const interestFilled = interest.length > 0;

  const validate = useCallback(() => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Informe seu nome completo";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "Informe um número com DDD válido";
    if (!interest) e.interest = "Por favor, selecione um serviço";
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [name, phone, interest]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, phone: true, interest: true });
    
    if (!validate()) return;

    setSending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          interest,
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erro ao processar envio.");
      }
      setDone(true);
      onSuccess?.();
    } catch (err) {
      setErrors({
        form: err instanceof Error ? err.message : "Erro de conexão. Tente novamente.",
      });
    } finally {
      setSending(false);
    }
  }

  const handleInterestClick = useCallback((label: string) => {
    setInterest((prev) => (prev === label ? "" : label));
    setTouched((p) => ({ ...p, interest: true }));
  }, []);

  const getInputVariant = useCallback((field: string, filled: boolean) => {
    if (touched[field] && errors[field]) return "error";
    if (focused[field]) return "focus";
    if (filled) return "filled";
    return "idle";
  }, [focused, touched, errors]);

  if (done) {
    return (
      <div className="relative max-w-xl mx-auto p-4 sm:p-6">
        {/* Orbes de fundo para o efeito Glass refletir */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 sm:p-12 shadow-[0_8px_32px_0_rgba(31,38,135,0.06)]"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary via-accent to-teal" />

          <div className="relative flex flex-col items-center text-center">
            <div className="relative mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-teal-400 to-emerald-500 shadow-xl shadow-teal-500/20"
              >
                <motion.svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <polyline points="20 6 9 17 4 12" />
                </motion.svg>
              </motion.div>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-black text-zinc-900 tracking-tight mb-3"
            >
              Sua vaga está reservada! 🎉
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-zinc-600 max-w-sm leading-relaxed text-sm sm:text-base"
            >
              Recebemos seu pedido com prioridade. Nossa equipe entrará em contato via
              <span className="font-bold text-teal-600"> WhatsApp</span> nas próximas horas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex items-center gap-2 rounded-full bg-white/60 border border-white/80 backdrop-blur-xs px-4 py-2 text-xs font-bold text-zinc-500 shadow-2xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
              </span>
              Painel de triagem online ativo
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative max-w-xl mx-auto p-4 sm:p-6">
      {/* Luzes decorativas por trás do vidro fosco */}
      <div className="absolute top-1/4 -left-12 w-48 h-48 bg-accent/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-12 w-48 h-48 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-6 sm:p-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.08)]"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary via-accent to-teal" />

          <div className="relative z-10">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 border border-white/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                Atendimento Exclusivo
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight mt-3">
                Solicite seu Agendamento <span className="inline-block">🚀</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 font-medium mt-1.5">
                Preencha os campos e receba o retorno de um especialista.
              </p>
            </div>

            <div className="space-y-5">
              {/* Nome */}
              <div>
                <motion.div
                  animate={getInputVariant("name", nameFilled)}
                  variants={inputVariants}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl border backdrop-blur-md"
                >
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-all duration-300 ${focused.name ? "text-accent scale-105" : nameFilled ? "text-teal-500" : "text-zinc-400"}`}>
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <input
                    id="lead-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocused((p) => ({ ...p, name: true }))}
                    onBlur={() => {
                      setFocused((p) => ({ ...p, name: false }));
                      setTouched((p) => ({ ...p, name: true }));
                    }}
                    placeholder=" "
                    autoComplete="name"
                    className="w-full bg-transparent pl-11 pr-10 pt-5 pb-2 text-sm font-semibold text-zinc-800 outline-none"
                  />
                  <label
                    htmlFor="lead-name"
                    className={`absolute left-11 font-bold transition-all duration-200 pointer-events-none ${
                      nameFilled || focused.name
                        ? "top-1.5 text-[9px] uppercase tracking-wider text-accent"
                        : "top-1/2 -translate-y-1/2 text-sm text-zinc-400 font-medium"
                    } ${nameFilled && !focused.name ? "text-teal-600" : ""}`}
                  >
                    Nome completo
                  </label>

                  <AnimatePresence>
                    {touched.name && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-y-0 right-0 flex items-center pr-4">
                        {errors.name ? <span className="text-red-500 text-xs">⚠️</span> : nameFilled ? <span className="text-teal-500 font-bold text-xs">✓</span> : null}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
                <FieldError error={touched.name ? errors.name : undefined} />
              </div>

              {/* Telefone */}
              <div>
                <motion.div
                  animate={getInputVariant("phone", phoneFilled)}
                  variants={inputVariants}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl border backdrop-blur-md"
                >
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-all duration-300 ${focused.phone ? "text-accent scale-105" : phoneFilled ? "text-teal-500" : "text-zinc-400"}`}>
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <input
                    id="lead-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(maskPhone(e.target.value))}
                    onFocus={() => setFocused((p) => ({ ...p, phone: true }))}
                    onBlur={() => {
                      setFocused((p) => ({ ...p, phone: false }));
                      setTouched((p) => ({ ...p, phone: true }));
                    }}
                    placeholder=" "
                    autoComplete="tel"
                    className="w-full bg-transparent pl-11 pr-10 pt-5 pb-2 text-sm font-semibold text-zinc-800 outline-none"
                  />
                  <label
                    htmlFor="lead-phone"
                    className={`absolute left-11 font-bold transition-all duration-200 pointer-events-none ${
                      phoneFilled || focused.phone
                        ? "top-1.5 text-[9px] uppercase tracking-wider text-accent"
                        : "top-1/2 -translate-y-1/2 text-sm text-zinc-400 font-medium"
                    } ${phoneFilled && !focused.phone ? "text-teal-600" : ""}`}
                  >
                    Telefone (WhatsApp)
                  </label>

                  <AnimatePresence>
                    {touched.phone && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-y-0 right-0 flex items-center pr-4">
                        {errors.phone ? <span className="text-red-500 text-xs">⚠️</span> : phoneFilled ? <span className="text-teal-500 font-bold text-xs">✓</span> : null}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
                <FieldError error={touched.phone ? errors.phone : undefined} />
              </div>

              {/* Interesses */}
              <div>
                <p className={`text-xs font-black uppercase tracking-wider mb-2.5 transition-colors duration-300 ${errors.interest && touched.interest ? "text-red-500" : interestFilled ? "text-teal-600" : "text-zinc-500"}`}>
                  Selecione o tratamento de interesse:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {interests.map(({ label, icon }) => {
                    const selected = interest === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => handleInterestClick(label)}
                        className={`group relative flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all duration-200 text-left cursor-pointer backdrop-blur-xs ${
                          selected
                            ? "border-accent bg-accent/10 text-accent shadow-xs ring-1 ring-accent/30"
                            : "border-white/50 bg-white/20 text-zinc-600 hover:border-white/80 hover:bg-white/40"
                        }`}
                      >
                        <span className={`transition-transform duration-200 ${selected ? "scale-115" : "group-hover:scale-110"}`}>{icon}</span>
                        <span className="flex-1 truncate">{label}</span>

                        <AnimatePresence>
                          {selected && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{ type: "spring", stiffness: 400, damping: 20 }}
                              className="absolute right-3 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-accent text-white"
                            >
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    );
                  })}
                </div>
                <FieldError error={touched.interest ? errors.interest : undefined} />
              </div>

              {/* Mensagem */}
              <div>
                <motion.div
                  animate={focused.message ? "focus" : message ? "filled" : "idle"}
                  variants={inputVariants}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl border backdrop-blur-md"
                >
                  <div className="absolute top-4 left-0 flex items-start pl-4 pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-all duration-300 ${focused.message ? "text-accent" : message ? "text-teal-500" : "text-zinc-400"}`}>
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                    </svg>
                  </div>
                  <textarea
                    id="lead-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onFocus={() => setFocused((p) => ({ ...p, message: true }))}
                    onBlur={() => setFocused((p) => ({ ...p, message: false }))}
                    placeholder=" "
                    maxLength={300}
                    className="w-full bg-transparent pl-11 pr-4 pt-5 pb-2 text-sm font-semibold text-zinc-800 outline-none placeholder:text-zinc-300 resize-none"
                  />
                  <label
                    htmlFor="lead-message"
                    className={`absolute left-11 font-bold transition-all duration-200 pointer-events-none ${
                      message || focused.message
                        ? "top-1.5 text-[9px] uppercase tracking-wider text-accent"
                        : "top-4 text-sm text-zinc-400 font-medium"
                    } ${message && !focused.message ? "text-teal-600" : ""}`}
                  >
                    Observação <span className="font-medium normal-case text-zinc-400/70">(opcional)</span>
                  </label>
                </motion.div>
                <div className="flex justify-end pt-1 pr-1">
                  <span className={`text-[10px] font-bold tabular-nums ${message.length >= 280 ? "text-amber-500 animate-pulse" : "text-zinc-400"}`}>
                    {message.length}/300
                  </span>
                </div>
              </div>
            </div>

            {/* Erro Geral */}
            <AnimatePresence>
              {errors.form && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-4 rounded-xl bg-red-50/80 border border-red-200 p-3">
                  <p className="flex items-center gap-2 text-xs font-bold text-red-700">
                    ⚠️ {errors.form}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Botão de Envio */}
            <motion.button
              type="submit"
              disabled={sending}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 w-full overflow-hidden rounded-2xl bg-linear-to-r from-primary via-accent to-teal px-6 py-4 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
            >
              <span className="relative flex items-center justify-center gap-2">
                {sending ? (
                  <>
                    <svg className="animate-spin text-white" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeDashoffset="10" className="opacity-100" />
                    </svg>
                    <span>Processando solicitação...</span>
                  </>
                ) : (
                  <>
                    <span>Confirmar Agendamento</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </span>
            </motion.button>

            <p className="mt-4 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              🔒 Ambiente seguro. Seus dados estão protegidos.
            </p>
          </div>
        </motion.div>
      </form>
    </div>
  );
}