import Navbar from './Navbar';
import Footer from './Footer';
import VoiceControl from './VoiceControl';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      <VoiceControl />
    </div>
  );
};

export default Layout;

