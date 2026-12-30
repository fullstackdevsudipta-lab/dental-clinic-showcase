interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    centered = true,
}: SectionHeadingProps) {
    const alignment = centered ? "text-center mx-auto" : "text-left";

    return (
        <div className={`mb-10 max-w-2xl ${alignment}`}>
            {eyebrow && (
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                    {eyebrow}
                </p>
            )}
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
            {description && (
                <p className="mt-4 text-body text-muted">{description}</p>
            )}
        </div>
    );
}