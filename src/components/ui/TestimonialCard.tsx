import { Star } from "lucide-react";
import type { Testimonial } from "../../types";

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <article className="card-base card-hover flex h-full flex-col p-6">
            <div
                className="mb-4 flex items-center gap-1"
                aria-label={`Rated ${testimonial.rating} out of 5 stars`}
            >
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`h-5 w-5 ${i < testimonial.rating
                                ? "fill-primary text-primary"
                                : "text-border-strong"
                            }`}
                        aria-hidden="true"
                    />
                ))}
            </div>
            <p className="mb-6 flex-1 text-body text-ink">"{testimonial.feedback}"</p>
            <div className="border-t border-border pt-4">
                <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
                <p className="text-xs text-muted">Sample content — replace with verified review</p>
            </div>
        </article>
    );
}