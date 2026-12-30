import { Calendar, ArrowRight } from "lucide-react";
import { heroContent } from "../data/clinicData";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";

export function Hero() {
    return (
        <section id="home" className="bg-white">
            <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
                <div>
                    <p className="mb-4 inline-block rounded-pill bg-teal px-4 py-1.5 text-sm font-semibold text-primary">
                        Gentle, patient-first dental care
                    </p>
                    <h1 className="mb-6 text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-[56px]">
                        {heroContent.headline}
                    </h1>
                    <p className="mb-8 text-body-lg text-muted">
                        {heroContent.subheadline}
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button size="lg" onClick={() => scrollToSection("booking")}>
                            <Calendar className="h-5 w-5" aria-hidden="true" />
                            Book an Appointment
                        </Button>
                        <Button
                            size="lg"
                            variant="secondary"
                            onClick={() => scrollToSection("services")}
                        >
                            Explore Our Services
                            <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </Button>
                    </div>
                    <p className="mt-6 text-sm text-muted">
                        Comfortable care for seniors, families, and every smile in between.
                    </p>
                </div>

                <div className="relative">
                    <div className="overflow-hidden rounded-3xl bg-teal shadow-card">
                        <img
                            src={heroContent.imageUrl}
                            alt={heroContent.imageAlt}
                            className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[480px]"
                            loading="eager"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}