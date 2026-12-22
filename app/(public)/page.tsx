import Hero from "@/app/components/home/Hero";
import FeaturedWork from "@/app/components/home/FeaturedWork";
import AboutArtist from "@/app/components/home/AboutArtist";
import TattooStyles from "@/app/components/home/TattooStyles";
import VideoShowcase from "@/app/components/home/VideoShowcase";
import FAQ from "@/app/components/home/FAQ";
import BookingCTA from "@/app/components/home/BookingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <AboutArtist />
      <TattooStyles />
      <VideoShowcase />
      <FAQ />
      <BookingCTA />
    </>
  );
}
