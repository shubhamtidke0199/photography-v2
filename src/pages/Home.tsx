import { useState } from "react";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { useLenis } from "@/hooks/useLenis";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileCTABar from "@/components/layout/MobileCTABar";
import EnquiryDrawer from "@/components/booking/EnquiryDrawer";
import CustomCursor from "@/components/ui/CustomCursor";
import VideoModal from "@/components/ui/VideoModal";
import CinematicHero from "@/components/sections/CinematicHero";
import ShootTypeSelector from "@/components/sections/ShootTypeSelector";
import ArtisticIntro from "@/components/sections/ArtisticIntro";
import ServicesCinema from "@/components/sections/ServicesCinema";
import FashionShowcase from "@/components/sections/FashionShowcase";
import ShowreelSection from "@/components/sections/ShowreelSection";
import SelectedStories from "@/components/sections/SelectedStories";
import GalleryArchive from "@/components/sections/GalleryArchive";
import PhotoToFilm from "@/components/sections/PhotoToFilm";
import FilmsHorizontal from "@/components/sections/FilmsHorizontal";
import BehindTheMagic from "@/components/sections/BehindTheMagic";
import TheArtist from "@/components/sections/TheArtist";
import Destinations from "@/components/sections/Destinations";
import ReelsStrip from "@/components/sections/ReelsStrip";
import Testimonial from "@/components/sections/Testimonial";
import FinalConversion from "@/components/sections/FinalConversion";

function HomeContent() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  useLenis();

  return (
    <>
      <Nav />
      <main className="pb-16 md:pb-0">
        <CinematicHero onShowreel={() => setShowreelOpen(true)} />
        <ShootTypeSelector />
        <ArtisticIntro />
        <ServicesCinema />
        <FashionShowcase />
        <ShowreelSection onPlay={() => setShowreelOpen(true)} />
        <SelectedStories />
        <GalleryArchive />
        <PhotoToFilm />
        <FilmsHorizontal onPlay={() => setShowreelOpen(true)} />
        <BehindTheMagic />
        <TheArtist />
        <Destinations />
        <ReelsStrip />
        <Testimonial />
        <FinalConversion />
        <Footer />
      </main>
      <WhatsAppButton />
      <MobileCTABar />
      <EnquiryDrawer />
      <CustomCursor />
      <VideoModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </>
  );
}

export default function Home() {
  return (
    <EnquiryProvider>
      <HomeContent />
    </EnquiryProvider>
  );
}
