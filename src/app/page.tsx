import Preloader from "@/components/layout/Preloader";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="relative h-screen w-full overflow-hidden text-light-grey">
        <div className="absolute inset-0 z-0">
          <img
            src="/image2.jpg"
            alt="Background Maillot Desktop"
            className="hidden md:block h-full w-full object-cover object-top blur-[1px] opacity-80"
          />

          <video
            src="/pub-figuratif.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="block md:hidden h-full w-full object-cover object-top blur-[1px] opacity-80"
          />

          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center pt-48 md:pt-0">
          <Link href="/shop">
            <button className="font-title text-2xl md:text-6xl tracking-widest text-black px-10 py-4 transition-all duration-300 rounded-full border-8 text-light-grey border-light-grey hover:bg-light-grey hover:text-dark mt-50 cursor-pointer">
              SHOP NOW
            </button>
          </Link>
        </div>
      </main>
    </>
  );
}