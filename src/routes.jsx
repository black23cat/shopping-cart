import App from './components/App/App';
import ShopPage from './components/ShopPage/ShopPage';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';

const routes = [
  { path: '/', element: <App /> },
  { path: '/shop', element: <ShopPage /> },
  { path: '/cart', element: <ShoppingCart /> },
];

export default routes;
