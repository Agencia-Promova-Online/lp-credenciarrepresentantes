import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ThankYou from './ThankYou';
import IndicationLinkGenerator from './IndicationLinkGenerator';
import BlackFridayPage from './blackfriday/BlackFridayPage';
import Qualificacao from './features/qualificacao/Qualificacao';
import LegalPage from './features/qualificacao/LegalPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/black" element={<BlackFridayPage />} />
        <Route path="/qualificacao" element={<Qualificacao />} />
        <Route path="/gerador-indicacao" element={<IndicationLinkGenerator />} />
        <Route path="/obrigado" element={<ThankYou />} />
        <Route path="/privacidade" element={<LegalPage kind="privacidade" />} />
        <Route path="/termos" element={<LegalPage kind="termos" />} />
      </Routes>
    </Router>
  );
}

export default App;
