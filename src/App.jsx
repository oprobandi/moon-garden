import { useRef, useState } from "react";
import StarField    from "./components/StarField";
import OrbBg       from "./components/OrbBg";
import Nav         from "./components/Nav";
import Ticker      from "./components/Ticker";
import Hero        from "./components/Hero";
import MysticQuotes from "./components/MysticQuotes";
import GardenDemo  from "./components/GardenDemo";
import Ritual      from "./components/Ritual";
import Gallery     from "./components/Gallery";
import LunarWheel  from "./components/LunarWheel";
import Grimoire    from "./components/Grimoire";
import Testimonials from "./components/Testimonials";
import CTA         from "./components/CTA";
import Footer      from "./components/Footer";
import SignUpModal from "./components/SignUpModal";
import Toast       from "./components/Toast";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [toast,     setToast]     = useState(null);
  const demoRef = useRef(null);

  const openModal  = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const scrollToDemo = () =>
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const showToast = (msg) => setToast(msg);

  return (
    <>
      {/* Ambient layers — fixed, behind everything */}
      <OrbBg />
      <StarField />

      <Nav onEnter={openModal} />
      <Ticker />

      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero
          onBegin={scrollToDemo}
          onEnter={openModal}
        />

        <MysticQuotes />

        <GardenDemo
          onSignup={openModal}
          demoRef={demoRef}
        />

        <Ritual />

        <Gallery />

        <LunarWheel />

        <Grimoire />

        <Testimonials />

        <CTA onSignUp={openModal} />
      </main>

      <Footer />

      {showModal && (
        <SignUpModal
          onClose={closeModal}
          onSuccess={() =>
            showToast("Your garden has been planted. Welcome home. 🌙")
          }
        />
      )}

      {toast && (
        <Toast
          message={toast}
          onDone={() => setToast(null)}
        />
      )}
    </>
  );
}
