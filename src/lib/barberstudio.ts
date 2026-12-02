export const whatsappUrl = "https://wa.me/573023683672?text=Hola,%20quiero%20probar%20BarberStudio";

export const trialDays = 14;

export const plans = [
  { id: "basic", name: "Plan Básico", monthly: 59900, annual: 599000, barberLimit: 2, assistantQueries: 0, recommended: false,
    description: "Agenda web 24/7 con el nombre de tu barbería, hasta 2 barberos activos, turnos online y walk-ins ilimitados y resumen de caja diario." },
  { id: "pro", name: "Plan Pro", monthly: 89900, annual: 899000, barberLimit: Infinity, assistantQueries: 300, recommended: true,
    description: "Todo lo del Plan Básico + barberos ilimitados + asistente inteligente en español (300 consultas al mes para revisar turnos y ventas) + soporte prioritario." },
] as const;

export function formatCop(amount: number) {
  return "$" + new Intl.NumberFormat("es-CO").format(amount);
}