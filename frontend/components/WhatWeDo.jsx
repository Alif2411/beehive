import Link from "next/link";

export default function WhatWeDo() {
  return (
    <div className="bg-gradient-to-t from-amber-50 to-black text-white py-12 px-5">
      {/*gradiant background*/}
      <div className="mx-auto flex gap-7 md:p-20 md:flex-row flex-col">
        {/*what we do content*/}
        <div className="p-7 rounded-2xl border border-white/6 bg-gradient-to-b from-white/2 to-white/5 shadow-2xl">
          <div className="inline-block bg-amber-300/10 text-amber-400 font-bold px-3 py-1 rounded-full text-sm mb-3">
            What We Do
          </div>

          <h2 className="text-2xl md:text-3xl leading-tight font-semibold text-white mb-3">
            We connect buyers who want to own a home with investors who want to
            grow their wealth ethically.
          </h2>

          <p className="text-white/75 mb-5 max-w-prose">
            Our model is Shariah-compliant — based on partnership and rental,
            not loans or interest (riba).
          </p>

          <ul className="list-none p-0 m-0 grid gap-2 mb-4">
            <li className="flex items-center gap-3 text-white font-medium">
              <span className="w-5 h-5 text-amber-400 flex-none drop-shadow flex items-center justify-center">
                ✓
              </span>
              For Buyers — Apply, pay affordable monthly rent, and gradually
              gain ownership.
            </li>
            <li className="flex items-center gap-3 text-white font-medium">
              <span className="w-5 h-5 text-amber-400 flex-none drop-shadow flex items-center justify-center">
                ✓
              </span>
              For Investors — Invest in real properties and earn a rental profit
              share.
            </li>
            <li className="flex items-center gap-3 text-white font-medium">
              <span className="w-5 h-5 text-amber-400 flex-none drop-shadow flex items-center justify-center">
                ✓
              </span>
              Targeted 1.5X return in 10 years — ethical, transparent, and
              focused on long-term growth.
            </li>
          </ul>

          <div className="flex gap-3 flex-wrap mt-3">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-lg transform transition hover:-translate-y-1"
            >
              Apply for your dream home
            </a>
            <a
              href="#invest"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold border border-amber-600/75 text-amber-400 hover:opacity-100 transform transition hover:-translate-y-1"
            >
              Invest in properties
            </a>
          </div>
        </div>
        {/*for buyers and investors*/}
        <div className="flex flex-col min-w-[30%] gap-4">
          {/*buyers*/}
          <div className="rounded-lg p-4 border bg-white/6 shadow-lg flex flex-col gap-3 border-l-4 border-amber-400/20">
            <div className="flex justify-between items-center">
              <h3 className="m-0 text-lg font-semibold text-white">
                For Buyers
              </h3>
              <span className="bg-amber-300/10 text-amber-400 font-bold px-2 py-1 rounded-full text-sm">
                Shariah-friendly
              </span>
            </div>

            <ul className="list-none p-0 m-0 grid gap-2">
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Apply for your dream home
              </li>
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Pay affordable monthly rent
              </li>
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Gradually gain ownership
              </li>
            </ul>

            <a
              href="#apply"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-lg transform transition hover:-translate-y-1"
            >
              Start Application
            </a>
          </div>
          {/*investors*/}
          <div className="rounded-lg p-4 border bg-white/6 shadow-lg flex flex-col gap-3 border-l-4 border-amber-400/20">
            <div className="flex justify-between items-center">
              <h3 className="m-0 text-lg font-semibold text-white">
                For Investors
              </h3>
              <span className="bg-amber-300/10 text-amber-400 font-bold px-2 py-1 rounded-full text-sm">
                Real assets
              </span>
            </div>

            <ul className="list-none p-0 m-0 grid gap-2">
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Invest in real properties
              </li>
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Earn rental profit share
              </li>
              <li className="flex items-center gap-2 text-white/75 font-semibold">
                <span className=" text-amber-400">✓</span>
                Targeted 1.5X return in 10 years
              </li>
            </ul>

            <a
              href="#invest"
              className="px-4 py-2 rounded-lg font-bold bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-lg transform transition hover:-translate-y-1"
            >
              Explore Opportunities
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
