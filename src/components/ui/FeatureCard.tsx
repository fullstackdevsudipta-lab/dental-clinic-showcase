import * as Icons from "lucide-react";
import type { Feature } from "../../types";

interface FeatureCardProps {
    feature: Feature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
    const IconComponent =
        (Icons[feature.icon as keyof typeof Icons] as React.ComponentType<{
            className?: string;
        }>) || Icons.CheckCircle;

    return (
        <article className="card-base card-hover flex h-full flex-col p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal">
                <IconComponent className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-ink">{feature.title}</h3>
            <p className="text-body text-muted">{feature.description}</p>
        </article>
    );
}