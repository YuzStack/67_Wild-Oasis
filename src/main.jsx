import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './AppLayout';
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './routes';
import GlobalStyles from './styles/GlobalStyles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const router = createBrowserRouter(routes);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // staleTime: 60 * 1000,
      staleTime: 0,
    },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <GlobalStyles />
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);

window.__TANSTACK_QUERY_CLIENT__ = queryClient;
