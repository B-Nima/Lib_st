import { useState } from 'react';
import Layout from './components/Layout';
import DashboardOverview from './pages/DashboardOverview';
import UsersDemand from './pages/UsersDemand';
import FundCurriculum from './pages/FundCurriculum';
import ElectronicResources from './pages/ElectronicResources';
import Sustainability from './pages/Sustainability';
import Methodology from './pages/Methodology';

const pages: Record<string, React.ComponentType> = {
  overview: DashboardOverview,
  users: UsersDemand,
  fund: FundCurriculum,
  eresources: ElectronicResources,
  sustainability: Sustainability,
  methodology: Methodology,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('overview');

  const PageComponent = pages[currentPage] || DashboardOverview;

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      <PageComponent />
    </Layout>
  );
}
