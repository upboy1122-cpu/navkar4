import {
  Stethoscope,
  Scissors,
  HeartPulse,
  ShieldPlus,
  CalendarCheck,
} from 'lucide-react'

const services = [
  {
    title: 'General Surgery Consultation',
    description:
      'Comprehensive surgical consultations for a wide range of conditions. Our expert surgeons provide thorough evaluations and personalized treatment plans.',
    icon: Stethoscope,
  },
  {
    title: 'Surgical Procedures',
    description:
      'Advanced surgical procedures performed with precision and care. We use modern techniques to ensure optimal outcomes and faster recovery.',
    icon: Scissors,
  },
  {
    title: "Women's Health Consultation",
    description:
      'Specialized healthcare services for women at every stage of life. From routine check-ups to complex care, we provide compassionate support.',
    icon: HeartPulse,
  },
  {
    title: 'Preventive Healthcare',
    description:
      'Proactive health screenings and preventive care to keep you healthy. Early detection and prevention are key to long-term wellness.',
    icon: ShieldPlus,
  },
  {
    title: 'Follow-Up Care',
    description:
      'Dedicated post-treatment follow-up care to monitor your recovery. We ensure continuity of care for the best possible health outcomes.',
    icon: CalendarCheck,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Services
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Comprehensive Healthcare Services
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            We offer a wide range of medical services to meet your healthcare
            needs with expertise and compassion.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
