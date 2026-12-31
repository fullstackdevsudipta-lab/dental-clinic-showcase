import type {
    Service,
    Doctor,
    Testimonial,
    Feature,
    GalleryImage,
    FAQ,
    TrustIndicator,
} from "../types";

/**
 * ⚠️ ALL PLACEHOLDER / SAMPLE DATA
 * Replace every value below with verified clinic information before launch.
 * Do not present fictional doctors, qualifications, reviews, or credentials as genuine.
 */

export const clinicInfo = {
    name: "DentalCare Clinic",
    tagline: "Gentle Dental Care You Can Trust",
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    email: "info@dentalcare.example",
    emailHref: "mailto:info@dentalcare.example",
    address: "123 Healthcare Avenue, Kolkata, West Bengal, India",
    openingHours: [
        { days: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
        { days: "Sunday", hours: "Closed" },
    ],
    receptionistName: "Emily Johnson",
    mapEmbedUrl:
        "https://www.google.com/maps?q=Kolkata%2C%20West%20Bengal%2C%20India&output=embed",
    mapLinkUrl:
        "https://www.google.com/maps/search/?api=1&query=Kolkata%2C+West+Bengal%2C+India",
    social: {
        facebook: "https://facebook.com/",
        instagram: "https://instagram.com/",
        twitter: "https://twitter.com/",
    },
    /**
     * Web3Forms access key.
     * Read from the Vite environment variable in .env.
     * The key is public by design (Web3Forms), but keeping it in .env
     * avoids hard-coding it in source files.
     */
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string,
};

export const heroContent = {
    headline: "Your Smile Deserves Gentle Care.",
    subheadline:
        "Experience comfortable, personalized dental care with a team dedicated to keeping your smile healthy and confident.",
    imageUrl:
        "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
        "Dentist speaking with a patient in a bright, modern dental clinic",
};

export const trustIndicators: TrustIndicator[] = [
    { id: "t1", label: "Qualified dental team", icon: "ShieldCheck" },
    { id: "t2", label: "Modern equipment", icon: "Stethoscope" },
    { id: "t3", label: "Comfortable care", icon: "HeartHandshake" },
    { id: "t4", label: "Easy appointment booking", icon: "CalendarCheck" },
];

export const aboutContent = {
    heading: "About Our Dental Clinic",
    intro:
        "DentalCare Clinic is a welcoming dental practice built around patient comfort. We take the time to explain every treatment clearly, answer your questions, and make sure you feel at ease from the moment you arrive.",
    mission:
        "Our mission is to provide gentle, honest dental care that helps every patient keep a healthy, confident smile for life.",
    vision:
        "Our vision is a community where dental care feels calm, accessible, and stress-free for people of every age.",
    philosophy:
        "We believe good dentistry is built on clear communication, careful treatment, and long-term relationships. We treat every patient the way we would want our own family to be treated.",
    imageUrl:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Modern dental clinic treatment room",
};

export const services: Service[] = [
    {
        id: "general-dentistry",
        name: "General Dentistry",
        description:
            "Routine checkups, preventive care, and everyday dental treatments for the whole family.",
        icon: "Stethoscope",
    },
    {
        id: "dental-implants",
        name: "Dental Implants",
        description:
            "Replacement teeth that look, feel, and function like natural teeth. Explained clearly before you decide.",
        icon: "Anchor",
    },
    {
        id: "root-canal",
        name: "Root Canal Treatment",
        description:
            "Gentle treatment to save damaged teeth and relieve pain, with careful attention to your comfort.",
        icon: "Activity",
    },
    {
        id: "teeth-whitening",
        name: "Teeth Whitening",
        description:
            "Safe, professional whitening to brighten your smile. We'll explain what results to expect.",
        icon: "Sparkles",
    },
    {
        id: "dental-cleaning",
        name: "Dental Cleaning",
        description:
            "Thorough cleaning to remove plaque and tartar, keeping your gums healthy and your breath fresh.",
        icon: "Droplets",
    },
    {
        id: "braces",
        name: "Braces & Aligners",
        description:
            "Options to straighten teeth and improve your bite, with clear guidance on what's best for you.",
        icon: "AlignCenter",
    },
    {
        id: "cosmetic-dentistry",
        name: "Cosmetic Dentistry",
        description:
            "Treatments to improve the appearance of your smile, from simple touch-ups to full smile makeovers.",
        icon: "Smile",
    },
    {
        id: "pediatric-dentistry",
        name: "Pediatric Dentistry",
        description:
            "Gentle, patient dental care for children in a friendly environment that helps them feel safe.",
        icon: "Baby",
    },
    {
        id: "tooth-extraction",
        name: "Tooth Extraction",
        description:
            "Safe, comfortable removal of teeth when necessary, with clear aftercare instructions.",
        icon: "Scissors",
    },
];

export const doctors: Doctor[] = [
    {
        id: "dr-john-anderson",
        name: "Dr. John Anderson",
        qualifications: "[SAMPLE] BDS, MDS – General Dentistry",
        specialization: "General & Preventive Dentistry",
        introduction:
            "Dr. Anderson focuses on gentle, clear dental care and takes time to explain every treatment in simple terms.",
        imageUrl:
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: "dr-sarah-williams",
        name: "Dr. Sarah Williams",
        qualifications: "[SAMPLE] BDS – Cosmetic & Restorative Dentistry",
        specialization: "Cosmetic & Restorative Dentistry",
        introduction:
            "Dr. Williams helps patients feel confident about their smiles through careful, personalized treatment planning.",
        imageUrl:
            "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: "dr-michael-chen",
        name: "Dr. Michael Chen",
        qualifications: "[SAMPLE] BDS, MDS – Orthodontics",
        specialization: "Orthodontics & Pediatric Dentistry",
        introduction:
            "Dr. Chen works with children and adults alike to straighten smiles comfortably and calmly.",
        imageUrl:
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    },
];

export const whyChooseUs: Feature[] = [
    {
        id: "f1",
        title: "Experienced dental team",
        description:
            "A qualified team focused on gentle, careful treatment for every patient.",
        icon: "Users",
    },
    {
        id: "f2",
        title: "Hygienic environment",
        description:
            "Strict cleaning and sterilization practices in every treatment room.",
        icon: "ShieldCheck",
    },
    {
        id: "f3",
        title: "Modern equipment",
        description:
            "Up-to-date dental technology to support accurate diagnosis and comfortable treatment.",
        icon: "Stethoscope",
    },
    {
        id: "f4",
        title: "Patient-focused care",
        description:
            "Clear explanations, unhurried appointments, and treatment plans built around you.",
        icon: "HeartHandshake",
    },
    {
        id: "f5",
        title: "Comfortable experience",
        description:
            "A calm, welcoming clinic designed to help you feel at ease from arrival to departure.",
        icon: "Armchair",
    },
    {
        id: "f6",
        title: "Easy to reach",
        description:
            "Simple booking, clear directions, and friendly support when you call or visit.",
        icon: "MapPin",
    },
];

export const galleryImages: GalleryImage[] = [
    {
        id: "g1",
        alt: "Dental clinic reception area",
        imageUrl:
            "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: "g2",
        alt: "Modern dental treatment room",
        imageUrl:
            "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: "g3",
        alt: "Dental equipment in a clean clinic",
        imageUrl:
            "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: "g4",
        alt: "Dentist consulting with a patient",
        imageUrl:
            "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: "g5",
        alt: "Clinic interior with patient seating",
        imageUrl:
            "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: "g6",
        alt: "Dental team at work",
        imageUrl:
            "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
    },
];

export const testimonials: Testimonial[] = [
    {
        id: "r1",
        name: "Sample Patient A",
        rating: 5,
        feedback:
            "[SAMPLE REVIEW] The team explained everything clearly and made me feel comfortable from the first visit.",
    },
    {
        id: "r2",
        name: "Sample Patient B",
        rating: 5,
        feedback:
            "[SAMPLE REVIEW] Booking was simple, the clinic was clean, and I never felt rushed during my appointment.",
    },
    {
        id: "r3",
        name: "Sample Patient C",
        rating: 5,
        feedback:
            "[SAMPLE REVIEW] Gentle care and clear advice. I felt confident about my treatment plan.",
    },
];

export const faqs: FAQ[] = [
    {
        id: "faq-1",
        question: "How often should I visit a dentist?",
        answer:
            "Most people benefit from a checkup every six months. Your dentist may suggest a different schedule based on your oral health.",
    },
    {
        id: "faq-2",
        question: "Is dental treatment painful?",
        answer:
            "We take comfort seriously and use gentle techniques and modern numbing options to keep you comfortable. Let us know if you feel anxious — we'll adjust the appointment to support you.",
    },
    {
        id: "faq-3",
        question: "Do you treat children and elderly patients?",
        answer:
            "Yes. Our team is experienced in gentle care for children, adults, and senior citizens. We take extra time to explain every step for patients who prefer a slower pace.",
    },
    {
        id: "faq-4",
        question: "How do I book an appointment?",
        answer:
            "Use the appointment form on this page, call us, or send a WhatsApp message. We'll confirm availability and reply to you directly.",
    },
    {
        id: "faq-5",
        question: "What should I bring to my first visit?",
        answer:
            "Please bring a photo ID, any previous dental records or X-rays you have, and a list of medications you currently take.",
    },
];

export const timeSlots: string[] = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
];