 import React from 'react';
import { Button } from 'react-bootstrap';
import './TopBar.css';

const TopBar = () => {
  const go = (role) => { window.location.href = `/${role}`; };

  return (
    <header className="top-bar">
      <div className="top-bar__left">
        <span className="logo">LUCT</span>
        <span className="sub">Reporting System</span>
      </div>

      <nav className="top-bar__nav">
        {['lecturer', 'prl', 'pl', 'student'].map(r => (
          <Button
            key={r}
            className="role-btn"
            onClick={() => go(r)}
          >
            {r === 'prl' ? 'Principal Lecturer' : r.charAt(0).toUpperCase() + r.slice(1)}
          </Button>
        ))}
      </nav>
    </header>
  );
};

export default TopBar;