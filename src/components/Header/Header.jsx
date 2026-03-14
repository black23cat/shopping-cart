import { Link } from 'react-router';
import Nav from '../Nav/Nav';
import icon from '../../image/shopping-car.png';

export default function Header() {
  return (
    <header>
      <div className="header-icon-wrapper">
        <img src={icon} alt="Icon PlaceHolder" />
        <h1>Odin Shop</h1>
      </div>
      <Nav />
    </header>
  );
}
