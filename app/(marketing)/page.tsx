import { Hero } from "@/components/marketing/hero";
import {
  AiAnalyst,
  Cta,
  DataHealth,
  Deployment,
  HowWeWork,
  Platform,
  Problem,
  Security,
} from "@/components/marketing/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Platform />
      <DataHealth />
      <AiAnalyst />
      <Security />
      <HowWeWork />
      <Deployment />
      <Cta />
    </>
  );
}
