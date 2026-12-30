import { galleryImages } from "../data/clinicData";
import { SectionHeading } from "./ui/SectionHeading";

export function Gallery() {
    return (
        <section className="bg-white py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Our Clinic"
                    title="Clinic Gallery"
                    description="A calm, clean environment designed to help you feel at ease."
                />

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                    {galleryImages.map((img) => (
                        <figure
                            key={img.id}
                            className="overflow-hidden rounded-2xl bg-teal shadow-card transition-shadow duration-200 hover:shadow-card-hover"
                        >
                            <img
                                src={img.imageUrl}
                                alt={img.alt}
                                className="h-40 w-full object-cover sm:h-52 lg:h-60"
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        </figure>
                    ))}
                </div>

                <p className="mt-6 text-center text-sm text-muted">
                    Gallery images are sample visuals. Actual clinic photographs will be
                    provided by the clinic.
                </p>
            </div>
        </section>
    );
}