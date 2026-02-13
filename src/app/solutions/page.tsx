import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Solutions() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20">
                <h1 className="text-4xl font-bold mb-8 text-center">Solutions for Every Industry</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {['High Volume Hiring', 'Healthcare', 'Retail', 'Logistics', 'Franchise'].map((solution) => (
                        <div key={solution} className="p-6 border border-[var(--border)] rounded-lg hover:border-[var(--primary)] transition-colors">
                            <h3 className="text-2xl font-semibold mb-2">{solution}</h3>
                            <p className="text-[var(--muted)]">Tailored conversational AI workflows for {solution.toLowerCase()} needs.</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
