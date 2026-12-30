import { testimonials } from "../data/clinicData";
import { SectionHeading } from "./ui/SectionHeading";
import { TestimonialCard } from "./ui/TestimonialCard";

export function Testimonials() {
    return (
        <section id="reviews" className="bg-background py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Patient Reviews"
                    title="What Our Patients Say"
                    description="Sample reviews shown below. Verified patient feedback will replace these before launch."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((t) => (
                        <TestimonialCard key={t.id} testimonial={t} />
                    ))}
                </div>
            </div>
        </section>
    );
}