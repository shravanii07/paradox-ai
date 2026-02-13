import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { LogoTicker } from "@/components/sections/LogoTicker";

export default function Customers() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Our Customers</h1>
                <p className="text-[var(--muted)]">See how leading global brands are transforming hiring with Everleap.</p>
            </SectionWrapper>
            <LogoTicker />
            <SectionWrapper className="py-20">
                <div className="grid gap-8 md:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-[var(--surface)] p-8 rounded-lg">
                            <div className="h-40 bg-[var(--background)] rounded mb-4 flex items-center justify-center text-[var(--muted)]">Case Study Image</div>
                            <h3 className="text-xl font-bold mb-2">Global Retailer Hires 2x Faster</h3>
                            <p className="text-[var(--muted)]">Learn how AI reduced time-to-hire by 50%.</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
