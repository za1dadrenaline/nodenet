import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Problem from "@/components/problem";
import Fix from "@/components/fix";
import HowWeDeliver from "@/components/howwedeliver";
import Portfolio from "@/components/portfolio";
import PricingTeaser from "@/components/teaser";
import Footer from "@/components/footer";
import Cont from "@/components/cont";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Fix />
      <HowWeDeliver />
      <PricingTeaser />
      <Portfolio />
      <Cont />
      <Footer />
    </main>
  );
}



