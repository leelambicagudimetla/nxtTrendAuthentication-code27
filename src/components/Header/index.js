import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <nav className="header-container">
    <div className="header-container">
      <img
        className="website-logo"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        alt="website logo"
      />
      <ul className="header-links">
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="/login">
          <li>Login</li>
        </Link>
        <Link to="/products">
          <li>Products</li>
        </Link>
        <Link to="/cart">
          <li>Cart</li>
        </Link>
      </ul>

      <button type="button">Logout</button>
    </div>
    <div>
      <ul>
        <li>Cart</li>
        <li>Products</li>
      </ul>
    </div>
  </nav>
)
export default Header
