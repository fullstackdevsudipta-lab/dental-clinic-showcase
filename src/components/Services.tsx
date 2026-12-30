import { services } from "../data/clinicData";
import { scrollToSection } from "../utils/scroll";
import { SectionHeading } from "./ui/SectionHeading";
import { ServiceCard } from "./ui/ServiceCard";

interface ServicesProps {
    onSelectTreatment: (treatmentName: string) => void;
}

export function Services({ onSelectTreatment }: ServicesProps) {
    const handleLearnMore = (_id: string, name: string) => {
        onSelectTreatment(name);
        scrollToSection("booking");
    };

    return (
        <section id="services" className="bg-background py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Our Services"
                    title="Dental Services"
                    description="A full range of gentle dental treatments for every stage of life. Learn more about any service below."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            onLearnMore={handleLearnMore}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}