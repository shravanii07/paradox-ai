import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Partners() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20 text-center">
                <h1 className="text-4xl font-bold mb-6">Our Partners</h1>
                <p className="text-xl text-[var(--muted)] max-w-2xl mx-auto mb-10">
                    Collaborating with industry leaders to deliver the best conversational AI experiences.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {['Workday', 'SAP', 'Oracle', 'ADP', 'UKG', 'Cornerstone'].map((partner) => (
                        <div key={partner} className="p-8 border border-[var(--border)] rounded-lg flex items-center justify-center font-bold text-xl text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--primary)] transition-colors">
                            {partner}
                        </div>
                    ))}
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
