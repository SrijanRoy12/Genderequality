import Navbar from "@/components/Navbar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Hero from "@/components/Hero";
import Framework from "@/components/Framework";
import Foundations from "@/components/Foundations";
import WhyItMatters from "@/components/WhyItMatters";
import GlobalImpact from "@/components/GlobalImpact";
import SuccessStories from "@/components/SuccessStories";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Scroll indicator reading tracker */}
      <ScrollProgressBar />

      {/* Sticky navigation header */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Section 2: Framework overview */}
        <Framework />

        {/* Section 3: Pillars of Balance */}
        <Foundations />

        {/* Section 4: Infographics & Metrics */}
        <WhyItMatters />

        {/* Section 5: Global Impact Interactive Platform */}
        <GlobalImpact />

        {/* Section 6: Testimonials and Stories */}
        <SuccessStories />

        {/* Section 7: Action Center Campaign CTAs */}
        <CTA />
      </main>

      {/* Campaign navigation footer */}
      <Footer />
    </>
  );
}
