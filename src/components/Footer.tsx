import { Facebook, Instagram, Twitter } from "lucide-react";
import { clinicInfo, services } from "../data/clinicData";
import { scrollToSection } from "../utils/scroll";

const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Our Doctors", id: "doctors" },
    { label: "Reviews", id: "reviews" },
    { label: "Contact", id: "contact" },
];

export function Footer() {
    return (
        <footer className="border-t border-border bg-ink text-white">
            <div className="container-page py-14">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <div className="mb-4 flex items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                                <span className="font-heading text-lg font-bold text-white">
                                    D
                                </span>
                            </div>
                            <span className="font-heading text-lg font-semibold">
                                {clinicInfo.name}
                            </span>
                        </div>
                        <p className="text-[15px] leading-relaxed text-white/80">
                            Gentle, personalized dental care for seniors, families, and every
                            smile in between.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection(link.id);
                                        }}
                                        className="text-[15px] text-white/80 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Services</h3>
                        <ul className="space-y-2">
                            {services.slice(0, 6).map((service) => (
                                <li key={service.id}>
                                    <a
                                        href="#services"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection("services");
                                        }}
                                        className="text-[15px] text-white/80 transition-colors hover:text-white"
                                    >
                                        {service.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Contact</h3>
                        <ul className="space-y-3 text-[15px] text-white/80">
                            <li>{clinicInfo.address}</li>
                            <li>
                                <a
                                    href={clinicInfo.phoneHref}
                                    className="transition-colors hover:text-white"
                                >
                                    {clinicInfo.phone}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={clinicInfo.emailHref}
                                    className="transition-colors hover:text-white"
                                >
                                    {clinicInfo.email}
                                </a>
                            </li>
                        </ul>

                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href={clinicInfo.social.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-primary"
                            >
                                <Facebook className="h-5 w-5" aria-hidden="true" />
                            </a>
                            <a
                                href={clinicInfo.social.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-primary"
                            >
                                <Instagram className="h-5 w-5" aria-hidden="true" />
                            </a>
                            <a
                                href={clinicInfo.social.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter"
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-primary"
                            >
                                <Twitter className="h-5 w-5" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="transition-colors hover:text-white">
                            Privacy Policy
                        </a>
                        <a href="#" className="transition-colors hover:text-white">
                            Terms & Conditions
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}