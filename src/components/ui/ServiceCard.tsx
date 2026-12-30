import * as Icons from "lucide-react";
import type { Service } from "../../types";
import { Button } from "./Button";

interface ServiceCardProps {
    service: Service;
    onLearnMore: (serviceId: string, serviceName: string) => void;
}

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
    const IconComponent =
        (Icons[service.icon as keyof typeof Icons] as React.ComponentType<{
            className?: string;
        }>) || Icons.Stethoscope;

    return (
        <article className="card-base card-hover flex h-full flex-col p-6">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal">
                <IconComponent className="h-7 w-7 text-primary" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-ink">{service.name}</h3>
            <p className="mb-6 flex-1 text-body text-muted">{service.description}</p>
            <Button
                variant="tertiary"
                size="md"
                onClick={() => onLearnMore(service.id, service.name)}
                className="self-start px-0"
                ariaLabel={`Learn more about ${service.name}`}
            >
                Learn More →
            </Button>
        </article>
    );
}