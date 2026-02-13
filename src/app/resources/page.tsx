import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Resources() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20">
                <h1 className="text-4xl font-bold mb-8 text-center">Resources</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['Blog', 'Events', 'E-books'].map((resource) => (
                        <div key={resource} className="p-8 border border-[var(--border)] rounded-lg text-center hover:bg-[var(--surface)] transition-colors cursor-pointer">
                            <h2 className="text-2xl font-bold mb-2">{resource}</h2>
                            <p className="text-[var(--muted)]">Latest updates and insights.</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
