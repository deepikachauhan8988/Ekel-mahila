import React, { useEffect } from 'react';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import RegistrationPage from './pages/RegistrationPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import UserDashboardPage from './pages/UserDashboardPage.jsx';
import EkalMahilaSchemePage from './pages/EkalMahilaSchemePage.jsx';
import IntegratedDevelopmentPage from './pages/IntegratedDevelopmentPage.jsx';
import SustainableLivelihoodPage from './pages/SustainableLivelihoodPage.jsx';
import MeriSaheliPage from './pages/MeriSaheliPage.jsx';
import AnganwadiKalyanPage from './pages/AnganwadiKalyanPage.jsx';
import BalKalyanPage from './pages/BalKalyanPage.jsx';
import WomenChildFundPage from './pages/WomenChildFundPage.jsx';
import { initializePageInteractions } from './utils/pageInteractions.js';

const routes = {
  '/': HomePage,
  '/about-uwcds': AboutPage,
  '/registration': RegistrationPage,
  '/login': LoginPage,
  '/admin-login': AdminLoginPage,
  '/userdashboard': UserDashboardPage,
  '/mukhyamantri-ekal-mahila-swarojgar-yojana': EkalMahilaSchemePage,
  '/uttarakhand-mahila-samekit-vikas-yojana': IntegratedDevelopmentPage,
  '/mukhyamantri-mahila-satat-ajivika-yojana': SustainableLivelihoodPage,
  '/meri-saheli-sanitary-napkin-yojana': MeriSaheliPage,
  '/anganwadi-kalyan-kosh': AnganwadiKalyanPage,
  '/bal-kalyan-nidhi': BalKalyanPage,
  '/mukhyamantri-mahila-bal-bahumukhi-nidhi': WomenChildFundPage,
};

export default function App() {
  const pathname = window.location.pathname.toLowerCase();
  const legacyPage = pathname.split('/').filter(Boolean).pop();
  const cleanPath = pathname === '/index.html'
    ? '/'
    : pathname.endsWith('.html')
      ? `/${legacyPage.slice(0, -5)}`
      : pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    if (pathname.endsWith('.html')) {
      window.history.replaceState(null, '', `${cleanPath}${window.location.search}${window.location.hash}`);
    }
    initializePageInteractions();
  }, []);

  const Page = routes[cleanPath] || HomePage;
  return <Page />;
}
