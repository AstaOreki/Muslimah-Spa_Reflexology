import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import JourneyMarkers from "@/components/JourneyMarkers";
import Treatments from "@/components/Treatments";
import WhyGuestsLoveUs from "@/components/WhyGuestsLoveUs";
import MembershipPackages from "@/components/MembershipPackages";
import ReserveCta from "@/components/ReserveCta";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <JourneyMarkers />
        <Treatments />
        <WhyGuestsLoveUs />
        <MembershipPackages />
        <ReserveCta />
      </main>
      <SiteFooter />
    </>
  );
}
