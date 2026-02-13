import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Terms() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20 max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
                <p className="text-[var(--muted)] mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
                <div className="prose prose-invert">
                    <p>Welcome to Everleap. By accessing or using our website and services, you agree to be bound by these Terms of Service.</p>
                    {/* Placeholder content */}
                    <h2 className="text-xl font-bold mt-6 mb-2">1. Acceptance of Terms</h2>
                    <p>By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use the Services.</p>
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
