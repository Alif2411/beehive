import HeroSection from "@/components/HeroSection";
import WhatWeDo from "@/components/WhatWeDo";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col bg-black text-white overflow-hidden">
      {/* Hero Section - Using the user's component */}
      <HeroSection />

      {/* What We Do Section - Using the user's component */}
      <WhatWeDo />

      {/* Additional Value Proposition Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-900/10 to-black pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-amber-50">
              Why Choose BeeHive?
            </h2>
            <p className="text-lg text-gray-400">
              We are redefining the path to homeownership with a model built on trust, transparency, and shared prosperity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <span className="text-2xl">🚫</span>
              </div>
              <h3 className="text-xl font-semibold text-amber-100 mb-4">No Interest (Riba)</h3>
              <p className="text-gray-400 leading-relaxed">
                Our model is strictly Sharia-compliant. No hidden fees, no compounding interest. Just a fair partnership.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-amber-100 mb-4">Shared Risk & Reward</h3>
              <p className="text-gray-400 leading-relaxed">
                Investors and homeowners are partners. We share the journey, ensuring alignment of interests at every step.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-amber-100 mb-4">Fast Processing</h3>
              <p className="text-gray-400 leading-relaxed">
                Our streamlined digital platform verifies properties and processes applications faster than traditional banks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber-900/20 to-black border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ready to Start Your Journey?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/auth/register">
              <Button size="lg" className="rounded-full px-10 py-6 text-lg">
                Create Account
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="rounded-full px-10 py-6 text-lg">
                Talk to an Advisor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
