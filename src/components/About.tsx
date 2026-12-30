import { aboutContent } from "../data/clinicData";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
    return (
        <section id="about" className="bg-white py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="About Our Clinic"
                    title="Care That Puts You First"
                    description="We take the time to understand your needs and explain every option clearly — so you can feel confident about your dental care."
                />

                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="order-2 lg:order-1">
                        <div className="overflow-hidden rounded-3xl bg-teal shadow-card">
                            <img
                                src={aboutContent.imageUrl}
                                alt={aboutContent.imageAlt}
                                className="h-[320px] w-full object-cover sm:h-[420px]"
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        </div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <p className="mb-6 text-body-lg text-ink">{aboutContent.intro}</p>

                        <div className="space-y-5">
                            <div className="rounded-2xl bg-background p-5">
                                <h3 className="mb-1 text-lg font-semibold text-ink">
                                    Our Mission
                                </h3>
                                <p className="text-body text-muted">{aboutContent.mission}</p>
                            </div>
                            <div className="rounded-2xl bg-background p-5">
                                <h3 className="mb-1 text-lg font-semibold text-ink">
                                    Our Vision
                                </h3>
                                <p className="text-body text-muted">{aboutContent.vision}</p>
                            </div>
                            <div className="rounded-2xl bg-teal p-5">
                                <h3 className="mb-1 text-lg font-semibold text-ink">
                                    Our Philosophy
                                </h3>
                                <p className="text-body text-ink">{aboutContent.philosophy}</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button
                                variant="secondary"
                                onClick={() => scrollToSection("contact")}
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}