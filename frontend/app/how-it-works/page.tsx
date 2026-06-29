import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function HowItWorks() {
    return (
        <div className="min-h-screen bg-black text-white">
            <section className="py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-bold text-amber-50 mb-8">
                        The BeeHive Model
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        A simple, transparent path to homeownership without interest.
                    </p>
                </div>
            </section>

            <section className="pb-24">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="relative border-l-2 border-amber-500/20 ml-4 md:ml-0 space-y-16">

                        {/* Step 1 */}
                        <div className="relative pl-12 md:pl-0">
                            <div className="absolute left-[-9px] top-0 w-5 h-5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                            <div className="md:grid md:grid-cols-5 md:gap-8">
                                <div className="md:col-span-2 md:text-right mb-4 md:mb-0">
                                    <h3 className="text-3xl font-bold text-amber-400">Step 01</h3>
                                    <p className="text-lg font-medium text-white">Find Your Home</p>
                                </div>
                                <div className="md:col-span-3 bg-white/5 p-8 rounded-2xl border border-white/10">
                                    <h4 className="text-xl font-semibold text-amber-100 mb-3">Selection & Application</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        You identify any property on the market that meets your needs. Submit the details along with the Realtor License information to BeeHive. We don&apos;t restrict you to a specific inventory.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative pl-12 md:pl-0">
                            <div className="absolute left-[-9px] top-0 w-5 h-5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                            <div className="md:grid md:grid-cols-5 md:gap-8">
                                <div className="md:col-span-2 md:text-right mb-4 md:mb-0">
                                    <h3 className="text-3xl font-bold text-amber-400">Step 02</h3>
                                    <p className="text-lg font-medium text-white">We Buy It</p>
                                </div>
                                <div className="md:col-span-3 bg-white/5 p-8 rounded-2xl border border-white/10">
                                    <h4 className="text-xl font-semibold text-amber-100 mb-3">Cash Purchase</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        Once verified, BeeHive purchases the property in full using our community investor pool. No bank mortgage involved. The title is held by BeeHive initially.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="relative pl-12 md:pl-0">
                            <div className="absolute left-[-9px] top-0 w-5 h-5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                            <div className="md:grid md:grid-cols-5 md:gap-8">
                                <div className="md:col-span-2 md:text-right mb-4 md:mb-0">
                                    <h3 className="text-3xl font-bold text-amber-400">Step 03</h3>
                                    <p className="text-lg font-medium text-white">Move In & Pay</p>
                                </div>
                                <div className="md:col-span-3 bg-white/5 p-8 rounded-2xl border border-white/10">
                                    <h4 className="text-xl font-semibold text-amber-100 mb-3">Rent-to-Own Contract</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        You move in immediately. You enter a 10-year contract where you pay a fixed monthly amount. The total price is locked at 1.5x the purchase price.
                                    </p>
                                    <div className="mt-4 p-4 bg-black/30 rounded-lg border border-amber-500/20">
                                        <p className="text-sm text-amber-200">
                                            Example: $500k Home → You pay $750k total over 10 years.
                                            <br />
                                            Monthly Payment: $6,250 (Fixed).
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="relative pl-12 md:pl-0">
                            <div className="absolute left-[-9px] top-0 w-5 h-5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                            <div className="md:grid md:grid-cols-5 md:gap-8">
                                <div className="md:col-span-2 md:text-right mb-4 md:mb-0">
                                    <h3 className="text-3xl font-bold text-amber-400">Step 04</h3>
                                    <p className="text-lg font-medium text-white">Full Ownership</p>
                                </div>
                                <div className="md:col-span-3 bg-white/5 p-8 rounded-2xl border border-white/10">
                                    <h4 className="text-xl font-semibold text-amber-100 mb-3">Title Transfer</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        At the end of the term, or whenever you complete the payments, the title is transferred to you 100%. You own the home free and clear.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="mt-24 text-center">
                        <Link href="/auth/register">
                            <Button size="lg" className="rounded-full px-12 py-6 text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all">
                                Start Your Application
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
