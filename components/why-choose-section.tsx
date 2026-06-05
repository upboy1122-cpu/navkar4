import {
  UserCheck,
  Heart,
  Users,
  Sparkles,
  HeartHandshake,
  Home,
} from 'lucide-react'

const features = [
  {
    title: 'Experienced Doctors',
    description:
      'Our doctors bring years of expertise and advanced training to every consultation.',
    icon: UserCheck,
  },
  {
    title: 'Patient-Centered Care',
    description:
      'We prioritize your comfort and well-being throughout your healthcare journey.',
    icon: Heart,
  },
  {
    title: 'Trusted by Families',
    description:
      'Generations of families have trusted Navkar Clinic for their healthcare needs.',
    icon: Users,
  },
  {
    title: 'Modern Treatment Approach',
    description:
      'We combine traditional care values with modern medical techniques.',
    icon: Sparkles,
  },
  {
    title: 'Supportive Staff',
    description:
      'Our friendly staff ensures a welcoming and stress-free experience.',
    icon: HeartHandshake,
  },
  {
    title: 'Comfortable Environment',
    description:
      'Our clinic provides a clean, comfortable, and calming atmosphere.',
    icon: Home,
  },
]

export function WhyChooseSection() {
  return (
    <section className="bg-primary py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
            Why Choose Us
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            The Navkar Clinic Difference
          </h2>
          <p className="mt-4 text-pretty text-lg text-primary-foreground/80">
            Discover why patients trust us for their healthcare needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl bg-primary-foreground/10 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/20">
                <feature.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-4 font-semibold text-primary-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-primary-foreground/80">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
