import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './components/AuthContext';
import { updateSeo } from './lib/seo';

export default function App() {
  useEffect(() => {
    updateSeo(router.state.location.pathname);
    return router.subscribe((state) => updateSeo(state.location.pathname));
  }, []);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
