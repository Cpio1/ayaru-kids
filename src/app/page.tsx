import { kindergarten } from "@/config/kindergarten";
import { firstImage, listImages, publicFileExists } from "@/lib/images";
import { resolveDocument } from "@/lib/documents";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Activities } from "@/components/sections/Activities";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";

/**
 * Runs at build time (static export): picks up photos dropped into /public/images/**
 * and drops local documents whose file does not exist (no dead links).
 */
export default function Home() {
  const { photos, groups, documents } = kindergarten;

  const heroPhoto = firstImage(photos.heroDir);
  const aboutPhoto = firstImage(photos.aboutDir);
  const groupPhotos = groups.map((g) => firstImage(g.photoDir));
  const gallery = listImages(photos.galleryDir);
  const docs = documents
    .filter((d) => d.source !== "local" || publicFileExists(d.file))
    .map(resolveDocument);

  return (
    <>
      <Header />
      <div id="page-content">
        <main id="main">
          <Hero photo={heroPhoto} />
          <About photo={aboutPhoto} />
          <Groups photos={groupPhotos} />
          <Nutrition />
          <Activities />
          <Gallery photos={gallery} />
          <Documents docs={docs} folderUrl={kindergarten.documentsFolderUrl} />
          <Contacts />
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </>
  );
}
