import HeroSection from "@/components/HeroSection";
import TestimonialWall from "@/components/TestimonialWall";
import MeetExpertSection from "@/components/MeetExpertSection";
import FaqSection from "@/components/FaqSection";
import SubscribeSteps from "@/components/SubscribeSteps";
import IssuesShowcase from "@/components/IssuesShowcase";

export default function Home() {
  return (
    <main className="bg-(--color-bg-primary)">
      <HeroSection />
      <TestimonialWall />
      <MeetExpertSection />
      <IssuesShowcase />
      <SubscribeSteps />
      <FaqSection />
    </main>
  );
}
