import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Runway } from "@/components/runway/Runway";
import { Collections } from "@/components/home/Collections";
import { Story } from "@/components/home/Story";
import { Community } from "@/components/home/Community";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <NewArrivals />
      <Runway />
      <Collections />
      <Story />
      <Community />
    </>
  );
}
