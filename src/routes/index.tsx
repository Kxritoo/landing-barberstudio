import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck2, Check, Scissors, Wallet, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCop, plans, trialDays, whatsappUrl } from "@/lib/barberstudio";
import { ScreenshotGallery } from "@/components/screenshot-gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BarberStudio | Llena tus sillas sin cruces de horario ni cuadernos" },
      { name: "description", content: "La app para barberías en Colombia donde tus clientes agendan en 30 segundos desde su celular y tú controlas tus turnos y tu caja diaria sin perder clientes por WhatsApp." },
      { property: "og:title", content: "BarberStudio | Llena tus sillas sin cruces de horario ni cuadernos" },
      { property: "og:description", content: "Organiza los turnos, los barberos y la caja diaria de tu barbería. 14 días gratis, sin tarjeta de crédito y sin cláusulas de permanencia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.32-4.8A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.1 7.1c.3-.2.7-.1.85.25l.8 1.65c.15.3.1.55-.1.8l-.6.65c.6 1.3 1.65 2.3 3 2.9l.65-.75c.2-.25.5-.3.8-.15l1.7.8c.3.15.45.45.3.8-.3.8-.8 1.3-1.7 1.3-2.8 0-6.85-3.5-6.85-6.2 0-.85.4-1.6 1.15-2.05Z" fill="currentColor" />
    </svg>
  );
}

function WhatsAppButton() {
  return (
    <Button variant="whatsapp" size="contact" asChild>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Escríbeme al WhatsApp
      </a>
    </Button>
  );
}

const benefits = [
  { icon: CalendarCheck2, title: "Cero cruces de horario", text: "Tus clientes ven solo las horas libres y reservan en 30 segundos sin llamarte ni escribirte." },
  { icon: MessageCircle, title: "No pierdes más cortes por WhatsApp", text: "Evita perder 3 o 4 cortes a la semana por mensajes sin responder y recupera hasta $350.000 al mes." },
  { icon: Wallet, title: "Control total de tu caja en segundos", text: "Anota clientes que llegan caminando en 10 segundos y revisa lo facturado hoy desde tu celular." },
];

const steps = [
  "Comparte el enlace de tu barbería en Instagram o WhatsApp y el cliente elige servicio, barbero y hora libre sin descargar nada.",
  "Mira toda la agenda del día por barbero, registra clientes sin cita (walk-in) y marca cada corte completado con un toque.",
  "Consulta tus ingresos del día y pregunta por tus turnos en español desde el celular en cualquier momento.",
];

function Index() {
  const [touchedCard, setTouchedCard] = useState<string | null>(null);
  return (
    <div onTouchStart={() => setTouchedCard(null)}>
      <header className="header page-width">
        <a href="#inicio" className="brand" aria-label="BarberStudio">
          <Scissors className="brand-mark" strokeWidth={1.6} aria-hidden="true" />
          <span>Barber<span className="text-primary">Studio</span></span>
        </a>
        <span className="header-line" aria-hidden="true" />
      </header>

      <main>
        <section id="inicio" className="hero" aria-labelledby="promesa">
          <img className="hero-photo" src="/barberstudio-shop.png" alt="Un barbero atendiendo a un cliente en una barbería de barrio" fetchPriority="high" />
          <div className="hero-content page-width">
            <h1 id="promesa">Llena tus sillas <span className="text-primary">sin cruces de horario</span> ni cuadernos</h1>
            <p className="hero-copy">La app para barberías en Colombia donde tus clientes agendan en 30 segundos desde su celular y tú controlas tus turnos y tu caja diaria sin perder clientes por WhatsApp.</p>
            <WhatsAppButton />
          </div>
        </section>

        <section className="section problem page-width" aria-labelledby="problema">
          <div className="problem-layout">
            <div>
              <div className="section-topline" aria-hidden="true"><Scissors size={18} /></div>
              <h2 id="problema">El problema</h2>
            </div>
            <p>Los viernes y sábados, con la silla llena y el teléfono sonando, los turnos anotados en cuaderno o mensajes sueltos de WhatsApp se cruzan. Cuando dos clientes llegan a la misma hora se pierde plata, los clientes se van por falta de respuesta rápida y al cerrar el día nadie sabe exacto cuánto cobró cada barbero.</p>
          </div>
        </section>

        <section className="section page-width" aria-label="Tres tarjetas de beneficios">
          <div className="benefits">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article className={`benefit ${touchedCard === title ? "card-touched" : ""}`} key={title} onTouchStart={(event) => { event.stopPropagation(); setTouchedCard(title); }}>
                <div className="icon-tile"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="section steps-section page-width" aria-labelledby="pasos">
          <div className="section-topline" aria-hidden="true"><Scissors size={18} /></div>
          <h2 id="pasos">Cómo funciona en <span className="text-primary">3 pasos</span></h2>
          <div className="steps">
            {steps.map((text, index) => (
              <article className={`step ${touchedCard === text ? "card-touched" : ""}`} key={text} onTouchStart={(event) => { event.stopPropagation(); setTouchedCard(text); }}>
                <h3 className="step-number">Paso {index + 1}</h3>
                <p>{text}</p>
                {index === 0 ? (
                  <ScreenshotGallery label="Pantallazo 1: reserva de turno" images={[
                    { src: "/reserva-servicio-barbero.png", alt: "Reserva de turno: selección del servicio y del barbero", width: 663, height: 798 },
                    { src: "/reserva-fecha-datos.png", alt: "Reserva de turno: selección de fecha y hora y datos del cliente", width: 662, height: 702 },
                  ]} />
                ) : index === 1 ? (
                  <ScreenshotGallery label="Pantallazo 2: agenda y turno rápido" images={[
                    { src: "/agenda-del-dia.png", alt: "Agenda del día: turnos por barbero y estado del corte", width: 660, height: 943 },
                    { src: "/turno-rapido-walk-in.png", alt: "Turno rápido: registro de un cliente sin cita", width: 662, height: 941 },
                  ]} />
                ) : (
                  <ScreenshotGallery label="Pantallazo 3: asistente de ingresos y turnos" images={[
                    { src: "/asistente-ingresos-turnos.png", alt: "Asistente IA: consulta de ingresos y turnos del día", width: 410, height: 340 },
                  ]} />
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="precios" className="section page-width" aria-labelledby="precio">
          <div className="pricing-heading">
            <div className="section-topline" aria-hidden="true"><Scissors size={18} /></div>
            <h2 id="precio">Precio claro y <span className="text-primary">sin letra menuda</span></h2>
            <p className="trial"><span className="text-foreground font-semibold">{trialDays} días gratis para probarla en tu barbería</span>, sin tarjeta de crédito y sin cláusulas de permanencia.</p>
          </div>
          <div className="plans">
            {plans.map((plan) => (
              <article className={`plan ${touchedCard === plan.id ? "card-touched" : ""}`} key={plan.id} onTouchStart={(event) => { event.stopPropagation(); setTouchedCard(plan.id); }}>
                <div className="plan-header">
                  <h3>{plan.name}</h3>
                  {plan.recommended && <span className="recommended">Recomendado</span>}
                </div>
                <div className="price"><strong>{formatCop(plan.monthly)}</strong><span>COP al mes</span></div>
                <p className="plan-description">{plan.description}</p>
                <p className="annual">Plan anual: <span className="text-primary font-semibold">{formatCop(plan.annual)}</span> (2 meses gratis).</p>
              </article>
            ))}
          </div>
          <p className="payment-note"><Check size={19} aria-hidden="true" /><span>Sin comisiones por corte (el cliente final paga directo en la barbería en efectivo o Nequi).</span></p>
        </section>

        <section className="closing" aria-labelledby="cierre">
          <div className="page-width">
            <h2 id="cierre">¿Listo para organizar tu barbería <span className="text-primary">en 10 minutos?</span></h2>
            <WhatsAppButton />
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="page-width">BarberStudio · Desarrollado por Karol Juliana Trejos Carmona · WhatsApp: +57 3023683672 · 2026</p>
      </footer>
    </div>
  );
}
