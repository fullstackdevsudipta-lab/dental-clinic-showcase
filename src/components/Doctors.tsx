import { doctors } from "../data/clinicData";
import { SectionHeading } from "./ui/SectionHeading";
import { DoctorCard } from "./ui/DoctorCard";

export function Doctors() {
    return (
        <section id="doctors" className="bg-white py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Our Team"
                    title="Meet Our Doctors"
                    description="A friendly team of dental professionals dedicated to gentle, careful care."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {doctors.map((doctor) => (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                </div>

                <p className="mt-8 text-center text-sm text-muted">
                    Doctor names, qualifications, and photographs shown here are sample
                    content. Actual details will be provided by the clinic.
                </p>
            </div>
        </section>
    );
}