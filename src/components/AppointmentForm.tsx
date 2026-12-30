import { useEffect, useState } from "react";
import { Calendar, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { clinicInfo, services, timeSlots } from "../data/clinicData";
import type { AppointmentData } from "../types";
import { validateAppointment, type AppointmentErrors } from "../utils/validation";
import { SectionHeading } from "./ui/SectionHeading";
import { Button } from "./ui/Button";

interface AppointmentFormProps {
    preselectedTreatment: string;
}

const initialData: AppointmentData = {
    fullName: "",
    phone: "",
    email: "",
    treatment: "",
    date: "",
    time: "",
};

export function AppointmentForm({ preselectedTreatment }: AppointmentFormProps) {
    const [data, setData] = useState<AppointmentData>(initialData);
    const [errors, setErrors] = useState<AppointmentErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        if (preselectedTreatment) {
            setData((prev) => ({ ...prev, treatment: preselectedTreatment }));
        }
    }, [preselectedTreatment]);

    const updateField = <K extends keyof AppointmentData>(
        field: K,
        value: AppointmentData[K]
    ) => {
        setData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError(null);

        const validationErrors = validateAppointment(data);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setSubmitting(true);

        // Demo submission — no real backend is connected.
        // Replace this timeout with a real API request when a backend is available.
        await new Promise((resolve) => setTimeout(resolve, 900));

        setSubmitting(false);
        setSubmitted(true);
    };

    const resetForm = () => {
        setData(initialData);
        setErrors({});
        setSubmitted(false);
        setSubmitError(null);
    };

    const today = new Date().toISOString().split("T")[0];

    return (
        <section id="booking" className="bg-white py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Book an Appointment"
                    title="Request an Appointment"
                    description="Fill in the form below and we'll contact you to confirm availability."
                />

                <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
                    <div className="lg:col-span-2">
                        <div className="card-base p-6">
                            <h3 className="mb-3 text-xl font-semibold text-ink">
                                Simple, easy booking
                            </h3>
                            <p className="mb-6 text-body text-muted">
                                We keep booking simple. Complete the form and our team will
                                reach out to confirm your appointment time.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-teal">
                                        <Calendar className="h-5 w-5 text-primary" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-ink">Prefer to call?</p>
                                        <a
                                            href={clinicInfo.phoneHref}
                                            className="text-body text-primary hover:underline"
                                        >
                                            {clinicInfo.phone}
                                        </a>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-background p-4 text-body text-muted">
                                    <strong className="text-ink">Important:</strong> Submitting
                                    this form sends a request only. Your appointment is not
                                    confirmed until our clinic contacts you.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        {submitted ? (
                            <div
                                className="card-base border-success bg-success-bg p-8 text-center"
                                role="status"
                                aria-live="polite"
                            >
                                <CheckCircle2
                                    className="mx-auto mb-4 h-14 w-14 text-success"
                                    aria-hidden="true"
                                />
                                <h3 className="mb-3 text-2xl font-semibold text-ink">
                                    Request received
                                </h3>
                                <p className="mb-6 text-body text-ink">
                                    Thank you, {data.fullName || "friend"}. We've received your
                                    appointment request and our team will contact you to confirm
                                    availability.
                                </p>
                                <p className="mb-6 text-sm text-muted">
                                    This is a demo submission — no real appointment has been
                                    scheduled. A live booking system will be connected before
                                    launch.
                                </p>
                                <Button onClick={resetForm}>Submit another request</Button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="card-base space-y-5 p-6 sm:p-8"
                                noValidate
                            >
                                {submitError && (
                                    <div
                                        className="flex items-start gap-3 rounded-xl border border-error bg-error-bg p-4"
                                        role="alert"
                                    >
                                        <AlertCircle
                                            className="mt-0.5 h-5 w-5 flex-shrink-0 text-error"
                                            aria-hidden="true"
                                        />
                                        <p className="text-body text-error">{submitError}</p>
                                    </div>
                                )}

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <FormField
                                        id="fullName"
                                        label="Full Name"
                                        required
                                        error={errors.fullName}
                                    >
                                        <input
                                            id="fullName"
                                            type="text"
                                            value={data.fullName}
                                            onChange={(e) => updateField("fullName", e.target.value)}
                                            className={inputClass(!!errors.fullName)}
                                            placeholder="Your full name"
                                            autoComplete="name"
                                            aria-invalid={!!errors.fullName}
                                            aria-describedby={
                                                errors.fullName ? "fullName-error" : undefined
                                            }
                                        />
                                    </FormField>

                                    <FormField
                                        id="phone"
                                        label="Phone Number"
                                        required
                                        error={errors.phone}
                                    >
                                        <input
                                            id="phone"
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) => updateField("phone", e.target.value)}
                                            className={inputClass(!!errors.phone)}
                                            placeholder="+91 98765 43210"
                                            autoComplete="tel"
                                            aria-invalid={!!errors.phone}
                                            aria-describedby={errors.phone ? "phone-error" : undefined}
                                        />
                                    </FormField>
                                </div>

                                <FormField
                                    id="email"
                                    label="Email Address"
                                    required
                                    error={errors.email}
                                >
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => updateField("email", e.target.value)}
                                        className={inputClass(!!errors.email)}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        aria-invalid={!!errors.email}
                                        aria-describedby={errors.email ? "email-error" : undefined}
                                    />
                                </FormField>

                                <FormField
                                    id="treatment"
                                    label="Preferred Treatment"
                                    required
                                    error={errors.treatment}
                                >
                                    <select
                                        id="treatment"
                                        value={data.treatment}
                                        onChange={(e) => updateField("treatment", e.target.value)}
                                        className={inputClass(!!errors.treatment)}
                                        aria-invalid={!!errors.treatment}
                                        aria-describedby={
                                            errors.treatment ? "treatment-error" : undefined
                                        }
                                    >
                                        <option value="">Select a treatment</option>
                                        {services.map((s) => (
                                            <option key={s.id} value={s.name}>
                                                {s.name}
                                            </option>
                                        ))}
                                        <option value="Not sure / General Consultation">
                                            Not sure / General Consultation
                                        </option>
                                    </select>
                                </FormField>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <FormField
                                        id="date"
                                        label="Preferred Date"
                                        required
                                        error={errors.date}
                                    >
                                        <input
                                            id="date"
                                            type="date"
                                            value={data.date}
                                            min={today}
                                            onChange={(e) => updateField("date", e.target.value)}
                                            className={inputClass(!!errors.date)}
                                            aria-invalid={!!errors.date}
                                            aria-describedby={errors.date ? "date-error" : undefined}
                                        />
                                    </FormField>

                                    <FormField
                                        id="time"
                                        label="Preferred Time"
                                        required
                                        error={errors.time}
                                    >
                                        <select
                                            id="time"
                                            value={data.time}
                                            onChange={(e) => updateField("time", e.target.value)}
                                            className={inputClass(!!errors.time)}
                                            aria-invalid={!!errors.time}
                                            aria-describedby={errors.time ? "time-error" : undefined}
                                        >
                                            <option value="">Select a time</option>
                                            {timeSlots.map((slot) => (
                                                <option key={slot} value={slot}>
                                                    {slot}
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        "Sending request..."
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" aria-hidden="true" />
                                            Submit Appointment Request
                                        </>
                                    )}
                                </Button>

                                <p className="text-center text-sm text-muted">
                                    By submitting, you agree to be contacted about your
                                    appointment request.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

function inputClass(hasError: boolean) {
    return `w-full rounded-xl border-2 bg-white px-4 py-3 text-[17px] text-ink transition-colors placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 ${hasError ? "border-error" : "border-border focus:border-primary"
        }`;
}

interface FormFieldProps {
    id: string;
    label: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
}

function FormField({ id, label, required, error, children }: FormFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block text-[17px] font-medium text-ink"
            >
                {label}
                {required && (
                    <span className="ml-1 text-error" aria-hidden="true">
                        *
                    </span>
                )}
            </label>
            {children}
            {error && (
                <p
                    id={`${id}-error`}
                    className="mt-2 flex items-center gap-1.5 text-sm text-error"
                    role="alert"
                >
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    {error}
                </p>
            )}
        </div>
    );
}