import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink text-center text-white">
      <div className="container-x">
        <p className="font-display text-[24vw] font-light leading-none text-white/10 sm:text-[16vw]">404</p>
        <h1 className="-mt-8 font-display text-3xl font-light sm:text-5xl">This page went off-grid</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you back to clean energy.
        </p>
        <Link href="/" className="btn bg-white text-ink hover:bg-cream mt-8">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    </section>
  );
}
