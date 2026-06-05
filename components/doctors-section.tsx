import Link from 'next/link'
import { Button } from '@/components/ui/button'

const WHATSAPP_LINK = 'https://wa.me/917314934917'

const doctors = [
  {
    name: 'Dr. Rajiv Jain',
    specialty: 'Surgeon',
    description:
      'Experienced surgeon known for trusted surgical care and patient-focused treatment. With years of expertise, Dr. Rajiv Jain brings precision and compassion to every procedure.',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dr. Priyanka Jain',
    specialty: 'Healthcare Specialist',
    description:
      'Dedicated healthcare professional providing compassionate and personalized patient care. Dr. Priyanka Jain specializes in women&apos;s health with a gentle, understanding approach.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80',
  },
]

export function DoctorsSection() {
  return (
    <section id="doctors" className="bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Medical Team
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Meet Our Experienced Doctors
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Our team of dedicated healthcare professionals is committed to
            providing you with the highest quality medical care.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:gap-12">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="group overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={doctor.image}
                  alt={`${doctor.name} - ${doctor.specialty}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-medium text-primary">
                  {doctor.specialty}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-foreground">
                  {doctor.name}
                </h3>
                <p
                  className="mt-3 text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: doctor.description }}
                />
                <Button asChild variant="outline" className="mt-4 w-full">
                  <Link
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book Consultation
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
