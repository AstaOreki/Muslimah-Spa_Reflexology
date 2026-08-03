import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import MosaicNav from "@/components/MosaicNav";
import JourneyMarkers from "@/components/JourneyMarkers";
import Treatments from "@/components/Treatments";
import WhyGuestsLoveUs from "@/components/WhyGuestsLoveUs";
import MembershipPackages from "@/components/MembershipPackages";
import ReserveCta from "@/components/ReserveCta";
import InstagramNewsletter from "@/components/InstagramNewsletter";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <MosaicNav />
        <JourneyMarkers />
        <Treatments />
        <WhyGuestsLoveUs />
        <MembershipPackages />
        <ReserveCta />
        <InstagramNewsletter />
      </main>
      <SiteFooter />
    </>
  );
}
