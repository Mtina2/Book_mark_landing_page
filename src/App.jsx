import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Features from './Components/Features';
import DownloadExtension from './Components/DownloadExtension'; 
import FAQ from './Components/FAQ';
import Footer from './Components/Footer';

export default function ATpp() {
  return (
     
    <main>
       <Navbar />
      <Hero />
      <Features />
      <DownloadExtension /> 
     
      <FAQ />
      <Footer />
    </main>
  );
}
