import Header from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Header";
import Hero from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Hero";
import IntroVideo from "../components/IntroVideo";
import Story from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Story";
import Features from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Features";
import Builds from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Builds";
import CustomBuilds from "../../26-roots-nextjs (2)/26-roots-nextjs/components/CustomBuilds";
import BuildList from "../../26-roots-nextjs (2)/26-roots-nextjs/components/BuildList";
import Footer from "../../26-roots-nextjs (2)/26-roots-nextjs/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <IntroVideo />
      <Story />
      <Features />
      <Builds />
      <CustomBuilds />
      <BuildList />
      <Footer />
    </main>
  );
}
