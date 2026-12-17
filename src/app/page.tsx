import Booking from "@/components/Booking";
import Garments from "@/components/Garments";
import Hero from "@/components/Hero";
import MaterialGallery from "@/components/MaterialGallery";
import OrderSteps from "@/components/OrderSteps";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Visit from "@/components/Visit";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Garments />
        <OrderSteps />
        <div id="atelier">
          <MaterialGallery />
        </div>
        <Visit />
        <Booking />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
