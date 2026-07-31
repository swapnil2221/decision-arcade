import { Hero } from "@/components/home/Hero";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ResourceDimensions } from "@/components/home/ResourceDimensions";
import { FeaturedSimulations } from "@/components/home/FeaturedSimulations";
import { ResultsPreview } from "@/components/home/ResultsPreview";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorksSection />
      <FeaturedSimulations />
      <ResourceDimensions />
      <ResultsPreview />
      <CategoriesSection />
      <FinalCTA />
    </>
  );
}
