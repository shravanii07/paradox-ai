import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Privacy() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20 max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
                <p className="text-[var(--muted)] mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
                <div className="prose prose-invert">
                    <p>At Everleap, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.</p>
                    {/* Placeholder content */}
                    <h2 className="text-xl font-bold mt-6 mb-2">1. Information We Collect</h2>
                    <p>We collect information you provide directly to us, such as when you create an account, request a demo, or contact customer support.</p>
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
