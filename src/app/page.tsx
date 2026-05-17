import NavBar from "@/components/sections/NavBar";
import HeroSection from "@/components/sections/HeroSection";
import ObjectGrid from "@/components/sections/ObjectGrid";
import CraftsmanSection from "@/components/sections/CraftsmanSection";
import CustomOrderSection from "@/components/sections/CustomOrderSection";
import ProcessSection from "@/components/sections/ProcessSection";
import FooterGallery from "@/components/sections/FooterGallery";
import { objectsData } from "@/data/objects";
import { craftsmenData } from "@/data/craftsmen";

/**
 * Rupa Objects — Landing Page
 * Komposisi seluruh section dalam urutan naratif.
 */
export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <ObjectGrid objects={objectsData} />
      <CraftsmanSection craftsmen={craftsmenData} />
      <CustomOrderSection />
      <ProcessSection />
      <FooterGallery />
    </main>
  );
}
