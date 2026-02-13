import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/Button";

export default function Platform() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20 text-center">
                <h1 className="text-5xl font-bold mb-6">The Everleap Platform</h1>
                <p className="text-xl text-[var(--muted)] max-w-2xl mx-auto mb-10">
                    A conversational AI platform built to automate the work you hate, so you can focus on the work you love.
                </p>
                <div className="flex justify-center gap-4">
                    <Button variant="primary" size="lg">Get a Demo</Button>
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
