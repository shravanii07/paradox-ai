import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/Button";

export default function Contact() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20">
                <div className="max-w-xl mx-auto bg-[var(--surface)] p-8 rounded-lg border border-[var(--border)]">
                    <h1 className="text-3xl font-bold mb-6 text-center">Get in Touch</h1>
                    <form className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Name</label>
                            <input type="text" className="w-full p-3 rounded bg-[var(--background)] border border-[var(--border)] text-white focus:border-[var(--primary)] outline-none" placeholder="Jane Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Work Email</label>
                            <input type="email" className="w-full p-3 rounded bg-[var(--background)] border border-[var(--border)] text-white focus:border-[var(--primary)] outline-none" placeholder="jane@company.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Company</label>
                            <input type="text" className="w-full p-3 rounded bg-[var(--background)] border border-[var(--border)] text-white focus:border-[var(--primary)] outline-none" placeholder="Company Inc." />
                        </div>
                        <Button variant="primary" className="mt-4 w-full">Request Demo</Button>
                    </form>
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
