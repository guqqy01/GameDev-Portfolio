import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { TopbarTab } from '../../types';
import Header from '../../components/Header';

// Each key is also the page's URL, so it must match a route path in App.tsx
const tabs: TopbarTab[] = [
  { key: 'Home', label: 'PORTFOLIO' },
  { key: 'About', label: 'ABOUT' },
  { key: 'Contact', label: 'CONTACT' },
];

function Home() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const slug = pathname.split('/')[1].toLowerCase();
  const currentTab = tabs.find((tab) => tab.key.toLowerCase() === slug)?.key ?? 'Home';

  return (
    <div>
      <Header
        logo="◆ Guqqy.dev"
        tabs={tabs}
        rightBar="OPEN TO WORK"
        onSwitchTab={(key) => navigate(`/${key}`)}
        currentTab={currentTab}
      />

      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}

export default Home;