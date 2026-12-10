// Steg 6 · App är toppen av trädet. Allt annat hänger under den.
// UPPGIFT: Sätt ihop sidan. Importera Header, Prylar och Footer och returnera dem i den här ordningen:
//   <Header />
//   <main id="start"> med <Prylar /> inuti
//   <Footer />

import Header from "./components/Header";
import Prylar from "./components/Prylar";
import Footer from "./components/Footer";

// En komponent får bara returnera ETT rotelement. Använd ett fragment <> ... </> som rot.
export default function App() {
  return (
    <div>
      <Header />
      <main id="start">
        <Prylar />
      </main>
      <Footer />
    </div>
  );
}
