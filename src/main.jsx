import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './AppLayout';
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './routes';
import GlobalStyles from './styles/GlobalStyles';

const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyles />
    <RouterProvider router={router} />
  </StrictMode>,
);
