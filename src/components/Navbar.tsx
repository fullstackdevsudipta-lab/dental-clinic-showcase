import { useEffect, useState } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { clinicInfo } from "../data/clinicData";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";

const navLinks = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Our Doctors", id: "doctors" },
    { label: "Reviews", id: "reviews" },
    { label: "Contact", id: "contact" },
];

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const handleNav = (id: string) => {
        setMenuOpen(false);
        scrollToSection(id);
    };

    return (
        <header
            className={`sticky top-0 z-50 w-full border-b border-border bg-white transition-shadow duration-200 ${scrolled ? "shadow-header" : ""
                }`}
        >
            <div className="container-page flex h-[76px] items-center justify-between">
                <a
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNav("home");
                    }}
                    className="flex items-center gap-2.5"
                    aria-label={`${clinicInfo.name} home`}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                        <span className="font-heading text-lg font-bold text-white">D</span>
                    </div>
                    <span className="font-heading text-lg font-semibold text-ink">
                        {clinicInfo.name}
                    </span>
                </a>

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                handleNav(link.id);
                            }}
                            className="rounded-lg px-4 py-2 text-[17px] font-medium text-ink transition-colors duration-150 hover:bg-primary-light hover:text-primary"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 lg:flex">
                    <a
                        href={clinicInfo.phoneHref}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-[17px] font-medium text-ink transition-colors hover:text-primary"
                        aria-label={`Call ${clinicInfo.name}`}
                    >
                        <Phone className="h-5 w-5" aria-hidden="true" />
                        <span className="hidden xl:inline">{clinicInfo.phone}</span>
                    </a>
                    <Button
                        size="md"
                        onClick={() => handleNav("booking")}
                        ariaLabel="Book an appointment"
                    >
                        <Calendar className="h-5 w-5" aria-hidden="true" />
                        Book Appointment
                    </Button>
                </div>

                <button
                    type="button"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-border text-ink transition-colors hover:bg-primary-light lg:hidden"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                >
                    {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {menuOpen && (
                <div
                    id="mobile-menu"
                    className="fixed inset-x-0 top-[76px] z-40 max-h-[calc(100vh-76px)] overflow-y-auto border-t border-border bg-white lg:hidden"
                >
                    <nav className="container-page flex flex-col py-4" aria-label="Mobile navigation">
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNav(link.id);
                                }}
                                className="rounded-lg px-3 py-4 text-[19px] font-medium text-ink transition-colors hover:bg-primary-light hover:text-primary"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href={clinicInfo.phoneHref}
                            className="mt-2 flex items-center gap-3 rounded-lg px-3 py-4 text-[19px] font-medium text-primary"
                        >
                            <Phone className="h-5 w-5" aria-hidden="true" />
                            {clinicInfo.phone}
                        </a>
                        <div className="mt-3">
                            <Button
                                size="lg"
                                onClick={() => handleNav("booking")}
                                className="w-full"
                                ariaLabel="Book an appointment"
                            >
                                <Calendar className="h-5 w-5" aria-hidden="true" />
                                Book Appointment
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}