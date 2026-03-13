import { Link } from 'react-router';

export default function Nav() {
  return (
    <nav>
      <Link to={'/'}>Home</Link>
      <Link to={'/'}>Shop</Link>
      <Link to={'/'}>Cart</Link>
    </nav>
  );
}
