import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CtaPage } from "./pages/CtaPage";
import { FlavorsPage } from "./pages/FlavorsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HeroPage } from "./pages/HeroPage";
import { StoryPage } from "./pages/StoryPage";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroPage />
        <GalleryPage />
        <FlavorsPage />
        <StoryPage />
        <CtaPage />
      </main>
      <Footer />
    </>
  );
}
