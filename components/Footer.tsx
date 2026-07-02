export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-zinc-800">
          <div className="md:col-span-2">
            <span className="text-xl font-bold text-white">
              Innova<span className="text-accent">Odonto</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed max-w-sm">
              Odontologia de excelência com atendimento humanizado. Cuidamos do
              seu sorriso com dedicação e tecnologia de ponta.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#servicos" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-white transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-white transition-colors">
                  Localização
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contato
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="tel:+5511999999999"
                  className="hover:text-white transition-colors"
                >
                  (11) 99999-9999
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@innovaodonto.com.br"
                  className="hover:text-white transition-colors"
                >
                  contato@innovaodonto.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} InnovaOdonto. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
}
