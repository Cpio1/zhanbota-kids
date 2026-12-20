import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n";
import { UiProvider } from "@/lib/ui";
import { getGalleryItems, getMascots } from "@/lib/media";
import { SITE_URL } from "@/lib/site-url";
import { DICTIONARIES } from "@/locales/dictionary";
import { MascotProvider } from "@/components/mascot/Mascot";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { GalleryPage } from "@/components/gallery/GalleryPage";

const kk = DICTIONARIES.kk.galleryPage;

export const metadata: Metadata = {
  title: kk.metaTitle,
  description: kk.metaDescription,
  ...(SITE_URL && { alternates: { canonical: "gallery/" } }),
  openGraph: { title: kk.metaTitle, description: kk.metaDescription },
};

// Отдельная страница со всеми фотографиями: /gallery/ (с учётом basePath на GitHub Pages).
export default function Page() {
  const photos = getGalleryItems();
  const mascots = getMascots();
  return (
    <I18nProvider page="gallery">
      <UiProvider>
        <MascotProvider files={mascots}>
          <SkipLink />
          <Header page="gallery" />
          <main id="main">
            <GalleryPage photos={photos} />
          </main>
          <Footer page="gallery" />
          <WhatsAppFloat />
        </MascotProvider>
      </UiProvider>
    </I18nProvider>
  );
}
