import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

export default function Company() {
    return (
        <main>
            <Navbar />
            <SectionWrapper className="pt-[160px] pb-20 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-6">About Everleap</h1>
                <p className="text-lg text-[var(--muted)] mb-8 leading-relaxed">
                    We believe that recruiting is a people game. And that technology should make it easier for people to do what they do best: build relationships.
                    That's why we built Olivia—the conversational AI assistant that helps recruiters and hiring managers spend less time on administrative tasks and more time with candidates.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
                    {[
                        { label: 'Founded', value: '2016' },
                        { label: 'Employees', value: '500+' },
                        { label: 'Countries', value: '47' },
                        { label: 'Languages', value: '100+' }
                    ].map((stat) => (
                        <div key={stat.label}>
                            <h3 className="text-3xl font-bold text-[var(--primary)]">{stat.value}</h3>
                            <p className="text-sm text-[var(--muted)] uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
            <Footer />
        </main>
    );
}
