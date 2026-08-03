import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import HowWeDeliver from "@/components/howwedeliver";
import Portfolio from "@/components/portfolio";
import PricingTeaser from "@/components/teaser";
import Footer from "@/components/footer";
import Cont from "@/components/cont";
import Problemfix from "@/components/problemfix";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problemfix />

      <HowWeDeliver />
      <PricingTeaser />
      <Portfolio />
      <Cont />
      <Footer />
    </main>
  );
}



