import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TrustBadges } from "@/components/landing/trust-badges";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ProductShowcase } from "@/components/landing/product-showcase";
import { ExploreProjects } from "@/components/landing/explore-projects";
import { UseCases } from "@/components/landing/use-cases";
import { StatsAnalytics } from "@/components/landing/stats-analytics";
import { Testimonials } from "@/components/landing/testimonials";
import { Security } from "@/components/landing/security";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900 font-sans">
      <Navbar />
      
      <main>
        {/* Section 2: Hero */}
        <Hero />
        
        {/* Section 3: Trust Badges */}
        <TrustBadges />
        
        {/* Section 4: Features Grid */}
        <Features />
        
        {/* Section 5: How It Works */}
        <HowItWorks />
        
        {/* Section 6: Product Showcase (Interactive Tabs) */}
        <ProductShowcase />
        
        {/* Section 7: Explore Projects */}
        <ExploreProjects />
        
        {/* Section 8: Use Cases */}
        <UseCases />
        
        {/* Section 9: Statistics & Analytics */}
        <StatsAnalytics />
        
        {/* Section 10: Testimonials */}
        <Testimonials />
        
        {/* Section 11: Security */}
        <Security />
        
        {/* Section 12: Final CTA */}
        <FinalCTA />
      </main>
      
      {/* Section 13: Footer */}
      <Footer />
    </div>
  );
}
