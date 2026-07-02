const stats = [
  { label: "Anos de experiência", value: "15+" },
  { label: "Pacientes atendidos", value: "+5.000" },
  { label: "Profissionais", value: "12" },
  { label: "Avaliação média", value: "4.9" },
];

export default function About() {
  return (
    <section id="sobre" className="bg-primary py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="aspect-4/3 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=700&h=525&fit=crop&q=80"
              alt="Clínica InnovaOdonto - Sala de atendimento moderna e equipada"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-white">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
              Sobre nós
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Sua saúde bucal em boas mãos
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Nossa missão é proporcionar saúde bucal e autoestima por meio de um
              atendimento acolhedor, tecnologia moderna e tratamentos
              personalizados. Acreditamos que cada sorriso tem uma história, e
              nosso trabalho é cuidar de cada detalhe para devolver a confiança e
              a qualidade de vida aos nossos pacientes.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-teal mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
