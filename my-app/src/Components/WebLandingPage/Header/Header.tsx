import './Header.css';
import Logo from '../../../Img/Logo.svg';
function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <nav className="nav">
        <a href="#">Destinations</a>
        <a href="#">Hotels</a>
        <a href="#">Flights</a>
        <a href="#">Bookings</a>
        <div className="divider" />
        <a href="#">Login</a>
        <button className="signup-button">Sign up</button>
        <select className="language-select">
          <option>EN</option>
          <option>FR</option>
          <option>VN</option>
        </select>
      </nav>
    </header>
  );
}

export default Header;
