import HeroSection from "@/components/HeroSection";
import TestimonialWall from "@/components/TestimonialWall";
import MeetExpertSection from "@/components/MeetExpertSection";
import FaqSection from "@/components/FaqSection";
import SubscribeSteps from "@/components/SubscribeSteps";

export default function Home() {
  return (
    <main className="bg-(--color-bg-primary)">
      <HeroSection />
      <TestimonialWall />
      <MeetExpertSection />
      <FaqSection />
      <SubscribeSteps />
    </main>
  );
}
