import { Link } from 'react-router';
import Nav from '../Nav/Nav';
import icon from '../../image/cart-plus.svg';

export default function Header() {
  return (
    <header>
      <img src={icon} alt="Icon PlaceHolder" />
      <Nav />
    </header>
  );
}
