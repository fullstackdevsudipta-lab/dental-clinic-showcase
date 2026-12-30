import type { AppointmentData } from "../types";

export type AppointmentErrors = Partial<Record<keyof AppointmentData, string>>;

export function validateAppointment(data: AppointmentData): AppointmentErrors {
    const errors: AppointmentErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
        errors.fullName = "Please enter your full name.";
    }

    const phoneDigits = data.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
        errors.phone = "Please enter a valid phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
        errors.email = "Please enter a valid email address.";
    }

    if (!data.treatment.trim()) {
        errors.treatment = "Please select a treatment.";
    }

    if (!data.date) {
        errors.date = "Please choose a preferred date.";
    } else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(data.date);
        chosen.setHours(0, 0, 0, 0);
        if (chosen < today) {
            errors.date = "Please choose a date in the future.";
        }
    }

    if (!data.time.trim()) {
        errors.time = "Please choose a preferred time.";
    }

    return errors;
}