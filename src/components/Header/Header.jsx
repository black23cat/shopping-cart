import Nav from '../Nav/Nav';
import icon from '../../image/shopping-car.png';
import { Link } from 'react-router';

export default function Header() {
  return (
    <header>
      <div className="header-icon-wrapper">
        <Link to={'/'}>
          <img src={icon} alt="Icon PlaceHolder" />
          <h1>Odin Shop</h1>
        </Link>
      </div>
      <Nav />
    </header>
  );
}
