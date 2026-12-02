import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar-container">

      <div className="navbar-links">

        <NavLink to="/Dashboard" className="nav-item">
          Dashboard
        </NavLink>

        {/* Config Dropdown */}
        <div className="dropdown">
          <span className="nav-item">Config ▾</span>

          <div className="dropdown-menu">
            <NavLink to="/ItemRegister">
              Item Register
            </NavLink>

            <NavLink to="/SupplierRegister">
              Supplier Register
            </NavLink>
          </div>
        </div>

        <NavLink to="/Transaction1" className="nav-item">
          Billing
        </NavLink>

        {/* Stocks Dropdown */}
        <div className="dropdown">
          <span className="nav-item">Stocks ▾</span>

          <div className="dropdown-menu">
            <NavLink to="/Stock">
              Stocks
            </NavLink>

            <NavLink to="/PurchaseOrder">
              Purchase Order
            </NavLink>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;