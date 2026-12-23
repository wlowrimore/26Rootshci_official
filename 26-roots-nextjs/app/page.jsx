import Header from "../components/Header";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Features from "../components/Features";
import Builds from "../components/Builds";
import CustomBuilds from "../components/CustomBuilds";
import BuildList from "../components/BuildList";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Story />
      <Features />
      <Builds />
      <CustomBuilds />
      <BuildList />
      <Footer />
    </main>
  );
}
