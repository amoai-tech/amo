import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './Header';
import Footer from './Footer';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const isOpenBotAnchor = /^\/openbot\/?$/.test(pathname) && (hash === '#use-cases' || hash === '#openbot-demo');
  useEffect(() => {
    if (!isOpenBotAnchor) window.scrollTo(0, 0);
  }, [pathname, isOpenBotAnchor]);
  return null;
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
