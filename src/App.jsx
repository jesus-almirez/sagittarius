import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TelemetryProvider } from './TelemetryContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import StarChart from './pages/StarChart';
import NebulaeGallery from './pages/NebulaeGallery';
import Coordinates from './pages/Coordinates';
import Observation from './pages/Observation';

const App = () => {
  return (
    <BrowserRouter>
      <TelemetryProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/star-chart" element={<StarChart />} />
            <Route path="/nebulae" element={<NebulaeGallery />} />
            <Route path="/coordinates" element={<Coordinates />} />
            <Route path="/observation" element={<Observation />} />
          </Routes>
        </Layout>
      </TelemetryProvider>
    </BrowserRouter>
  );
};

export default App;
