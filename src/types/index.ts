export interface Service {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface Doctor {
    id: string;
    name: string;
    qualifications: string;
    specialization: string;
    introduction: string;
    imageUrl: string;
}

export interface Testimonial {
    id: string;
    name: string;
    rating: number;
    feedback: string;
}

export interface Feature {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export interface GalleryImage {
    id: string;
    alt: string;
    imageUrl: string;
}

export interface FAQ {
    id: string;
    question: string;
    answer: string;
}

export interface TrustIndicator {
    id: string;
    label: string;
    icon: string;
}

export interface AppointmentData {
    fullName: string;
    phone: string;
    email: string;
    treatment: string;
    date: string;
    time: string;
}