import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-amber-600/10 blur-3xl rounded-full transform -translate-y-1/2 translate-x-1/2" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-amber-50 mb-6">
                        Our Mission
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        To empower communities with ethical, interest-free financial solutions that foster true ownership and wealth generation.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-amber-100">
                                Reimagining Home Finance
                            </h2>
                            <p className="text-gray-400 leading-relaxed">
                                For too long, the path to homeownership has been paved with interest-bearing debt, excluding millions who seek to live by their values. BeeHive was born from a desire to change this narrative.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                We believe that finance should be a tool for social good. By connecting ethical investors with aspiring homeowners, we create a virtuous cycle of prosperity where everyone benefits.
                            </p>
                            <div className="pt-4">
                                <Link href="/how-it-works">
                                    <Button variant="outline" className="rounded-full">
                                        See How It Works
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                            {/* Placeholder for an image */}
                            <div className="absolute inset-0 flex items-center justify-center text-amber-500/20 text-9xl font-bold">
                                BH
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-white/5 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-amber-50 mb-16">
                        Core Values
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 text-2xl font-bold">1</div>
                            <h3 className="text-xl font-semibold text-white">Integrity</h3>
                            <p className="text-gray-400">
                                We uphold the highest standards of Sharia compliance and ethical conduct in every transaction.
                            </p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 text-2xl font-bold">2</div>
                            <h3 className="text-xl font-semibold text-white">Transparency</h3>
                            <p className="text-gray-400">
                                No hidden clauses. We believe in clear, open communication with our partners and customers.
                            </p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 text-2xl font-bold">3</div>
                            <h3 className="text-xl font-semibold text-white">Community</h3>
                            <p className="text-gray-400">
                                We are building more than houses; we are building strong, financially independent communities.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
