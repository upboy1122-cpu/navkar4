import { Heart, ShieldCheck, Clock } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80"
                alt="Medical professionals providing patient care"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Accent decoration */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-primary/10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Navkar Clinic
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Your Trusted Healthcare Partner in Indore
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              At Navkar Clinic, we are committed to providing exceptional
              healthcare services with a focus on trust, compassion, and
              medical excellence. Our experienced team of doctors brings
              together expertise in surgery and women&apos;s health to deliver
              comprehensive care for patients of all ages.
            </p>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              With modern treatment approaches and a patient-centered
              philosophy, we strive to make every visit comfortable and every
              treatment effective. Our clinic has earned the trust of families
              across Indore through years of dedicated service.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Patient First
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Compassionate care always
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Trusted Care
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    92+ five-star reviews
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Modern Approach
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Latest treatments
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
