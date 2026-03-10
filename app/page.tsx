import HeroSection from "@/components/HeroSection";
import TestimonialWall from "@/components/TestimonialWall";
import MeetExpertSection from "@/components/MeetExpertSection";
import FaqSection from "@/components/FaqSection";
import SubscribeSteps from "@/components/SubscribeSteps";
import IssuesShowcase from "@/components/IssuesShowcase";
import StatsBanner from "@/components/StatsBanner";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="bg-(--color-bg-primary) pt-[68px]">
      <HeroSection />
      <TestimonialWall />
      <MeetExpertSection />
      <StatsBanner />
      <IssuesShowcase />
      <SubscribeSteps />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
