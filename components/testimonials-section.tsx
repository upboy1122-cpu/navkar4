import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'A trusted name in Indore – one of the best gynecologists and surgeons. Excellent services and very cooperative staff. Expert hand, caring heart.',
    author: 'Verified Patient',
    rating: 5,
  },
  {
    quote:
      'I had a very good experience with Dr. Rajiv Jain. My father had gallbladder stones and the surgery went very smoothly.',
    author: 'Verified Patient',
    rating: 5,
  },
  {
    quote:
      'Very nice experience at Navkar Clinic. Positive ambience, supportive staff and excellent treatment.',
    author: 'Verified Patient',
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Patient Reviews
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Read genuine reviews from patients who have experienced our care.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-xl bg-card p-6 shadow-sm"
            >
              <Quote className="absolute right-4 top-4 h-8 w-8 text-primary/10" />
              <div className="flex gap-0.5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="mt-4 text-pretty text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm font-medium text-foreground">
                — {testimonial.author}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-4xl gap-8 rounded-2xl bg-card p-8 shadow-sm sm:grid-cols-3">
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">92+</p>
            <p className="mt-1 text-muted-foreground">Five Star Reviews</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">5.0</p>
            <p className="mt-1 text-muted-foreground">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">100%</p>
            <p className="mt-1 text-muted-foreground">Patient Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  )
}
