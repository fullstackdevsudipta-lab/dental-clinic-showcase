import type { Doctor } from "../../types";

interface DoctorCardProps {
    doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
    return (
        <article className="card-base card-hover flex h-full flex-col overflow-hidden">
            <div className="bg-teal">
                <img
                    src={doctor.imageUrl}
                    alt={`Portrait of ${doctor.name}`}
                    className="h-56 w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
            </div>
            <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-1 text-xl font-semibold text-ink">{doctor.name}</h3>
                <p className="mb-1 text-sm font-medium text-primary">
                    {doctor.specialization}
                </p>
                <p className="mb-4 text-sm text-muted">{doctor.qualifications}</p>
                <p className="flex-1 text-body text-muted">{doctor.introduction}</p>
            </div>
        </article>
    );
}