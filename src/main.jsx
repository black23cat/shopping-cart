import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
<<<<<<< HEAD
import './styles/reset.css';
import './styles/index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
=======
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './routes.jsx';
import './styles/reset.css';
import './styles/styles.css';

const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
<<<<<<< HEAD
>>>>>>> 630fb4f (Initial commit)
  </StrictMode>,
=======
  </StrictMode>
>>>>>>> 490b0fb (style: Add font and styling reset to main page)
);
