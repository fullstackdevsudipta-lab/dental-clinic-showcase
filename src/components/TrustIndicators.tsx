import * as Icons from "lucide-react";
import { trustIndicators } from "../data/clinicData";

export function TrustIndicators() {
    return (
        <section className="border-y border-border bg-background">
            <div className="container-page py-10">
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {trustIndicators.map((item) => {
                        const IconComponent =
                            (Icons[item.icon as keyof typeof Icons] as React.ComponentType<{
                                className?: string;
                            }>) || Icons.CheckCircle;
                        return (
                            <li key={item.id} className="flex items-center gap-4">
                                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-teal">
                                    <IconComponent
                                        className="h-6 w-6 text-primary"
                                        aria-hidden="true"
                                    />
                                </div>
                                <span className="text-[17px] font-medium text-ink">
                                    {item.label}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}