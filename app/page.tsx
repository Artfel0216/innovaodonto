import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Differentiators from "@/components/Differentiators";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import BeforeAfter from "@/components/BeforeAfter";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import LeadForm from "@/components/LeadForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Differentiators />
        <Services />
        <ScrollReveal variant="fade-in-right">
          <About />
        </ScrollReveal>
        <Testimonials />
        <BeforeAfter />
        <HowItWorks />
        <FAQ />
        <ScrollReveal variant="fade-in-scale">
          <Location />
        </ScrollReveal>
        <section id="agendamento" className="relative py-28 overflow-hidden bg-linear-to-b from-primary/5 via-accent/3 to-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#0284c720_0%,#0284c708_50%,transparent_70%),radial-gradient(ellipse_at_bottom_right,#14b8a620_0%,#14b8a608_50%,transparent_70%),radial-gradient(ellipse_at_center,#0c4a6e08_0%,transparent_60%)]" />
          <div className="mx-auto max-w-3xl px-6 relative">
            <ScrollReveal variant="fade-in-up">
              <div className="text-center mb-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent/10 to-teal/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent mb-3 border border-accent/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  Agendamento
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                  Solicite seu agendamento
                </h2>
                <p className="text-lg text-zinc-500">
                  Preencha o formulário abaixo e entraremos em contato pelo
                  WhatsApp para confirmar sua consulta.
                </p>
              </div>
            </ScrollReveal>
            <LeadForm />
          </div>
        </section>
        <ScrollReveal>
          <CTA />
        </ScrollReveal>
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
