import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { clinicInfo } from "../data/clinicData";
import { SectionHeading } from "./ui/SectionHeading";
import { Button } from "./ui/Button";

export function Contact() {
    const whatsappUrl = `https://wa.me/${clinicInfo.whatsappNumber}?text=${encodeURIComponent(
        "Hello, I would like to ask about dental treatment."
    )}`;

    return (
        <section id="contact" className="bg-white py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Contact Us"
                    title="Visit Our Clinic"
                    description="We're here to help. Reach out by phone, email, or WhatsApp — or stop by during opening hours."
                />

                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div className="card-base p-6">
                            <h3 className="mb-4 text-xl font-semibold text-ink">
                                Contact Information
                            </h3>
                            <ul className="space-y-4">
                                <ContactItem
                                    icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
                                    label="Address"
                                    value={clinicInfo.address}
                                />
                                <ContactItem
                                    icon={<Phone className="h-5 w-5" aria-hidden="true" />}
                                    label="Phone"
                                    value={clinicInfo.phone}
                                    href={clinicInfo.phoneHref}
                                />
                                <ContactItem
                                    icon={<Mail className="h-5 w-5" aria-hidden="true" />}
                                    label="Email"
                                    value={clinicInfo.email}
                                    href={clinicInfo.emailHref}
                                />
                            </ul>
                        </div>

                        <div className="card-base p-6">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal">
                                    <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="text-xl font-semibold text-ink">Opening Hours</h3>
                            </div>
                            <ul className="space-y-2">
                                {clinicInfo.openingHours.map((entry) => (
                                    <li
                                        key={entry.days}
                                        className="flex justify-between border-b border-border pb-2 last:border-0 last:pb-0"
                                    >
                                        <span className="text-body text-ink">{entry.days}</span>
                                        <span className="text-body font-medium text-muted">
                                            {entry.hours}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Button href={clinicInfo.phoneHref} className="flex-1">
                                <Phone className="h-5 w-5" aria-hidden="true" />
                                Call Clinic
                            </Button>
                            <Button
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1"
                            >
                                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                                WhatsApp
                            </Button>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
                        <iframe
                            title="Clinic location on Google Maps"
                            src={clinicInfo.mapEmbedUrl}
                            className="h-[320px] w-full border-0 lg:h-full lg:min-h-[500px]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-muted">
                    Address, phone, email, and hours shown here are placeholders and will
                    be replaced with the clinic's actual information.
                </p>
            </div>
        </section>
    );
}

interface ContactItemProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
}

function ContactItem({ icon, label, value, href }: ContactItemProps) {
    return (
        <li className="flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-teal text-primary">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-sm font-medium text-muted">{label}</p>
                {href ? (
                    <a
                        href={href}
                        className="break-words text-body text-ink hover:text-primary hover:underline"
                    >
                        {value}
                    </a>
                ) : (
                    <p className="break-words text-body text-ink">{value}</p>
                )}
            </div>
        </li>
    );
}