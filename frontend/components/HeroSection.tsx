import Image from "next/image";
export default function HeroSection() {
  return (
    <div className="h-170 md:min-h-screen w-full bg-black relative flex flex-col -mt-20 p-2 pt-20 md:p-20 z-10">
      {/*writing holder*/}
      <div className="z-30 pt-i 10 pb-10 absolute bg-black/30 flex items-center w-full md:h-11/12">
        {/*writing*/}
        <div className="z-30 flex flex-col items-center justify-baseline md:w-4/10">
          <h1 className="text-5xl p-8 md:text-7xl font-bold text-amber-400 mb-6">
            Welcome to BeeHive
          </h1>
          <p className="p-8 text-lg md:text-xl text-amber-100 mb-8">
            Achieve Sharia-Compliant Homeownership through a Transparent,
            Community-Backed Partnership Model.
          </p>
          <div className="p-8 flex justify-baseline w-full m-2 mt-4">
            <a
              href="/get-started"
              aria-label="Get started as customer or investor"
              className="text-center inline-flex items-center justify-baseline p-2 rounded-full bg-amber-400 text-black font-semibold hover:-translate-y-0.5"
            >
              Get Started — Customers & Investors
            </a>
          </div>
        </div>
      </div>
      {/*image*/}
      <div className="z-20 right-0 pt-10 pb-10 absolute w-full h-11/12 p-2">
        <p>alif</p>
        <img
          src="https://drive.google.com/file/d/1Y6C0m_2K2I0rWGlzFNdl_ixputQ_occh/view?usp=sharing"
          alt="BeeHive"
          width={800}
          height={600}
          className="object-contain w-full h-full"
        />
      </div>
    </div>
  );
}
