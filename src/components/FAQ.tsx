import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "../data/clinicData";
import { SectionHeading } from "./ui/SectionHeading";

export function FAQ() {
    const [openId, setOpenId] = useState<string | null>(null);

    return (
        <section className="bg-background py-16 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Questions"
                    title="Frequently Asked Questions"
                    description="Simple answers to questions our patients often ask."
                />

                <div className="mx-auto max-w-3xl space-y-4">
                    {faqs.map((faq) => {
                        const isOpen = openId === faq.id;
                        return (
                            <div key={faq.id} className="card-base overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-background"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-panel-${faq.id}`}
                                >
                                    <span className="text-[18px] font-semibold text-ink">
                                        {faq.question}
                                    </span>
                                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-teal text-primary">
                                        {isOpen ? (
                                            <Minus className="h-4 w-4" aria-hidden="true" />
                                        ) : (
                                            <Plus className="h-4 w-4" aria-hidden="true" />
                                        )}
                                    </span>
                                </button>
                                {isOpen && (
                                    <div
                                        id={`faq-panel-${faq.id}`}
                                        className="border-t border-border px-6 py-5"
                                    >
                                        <p className="text-body text-muted">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}