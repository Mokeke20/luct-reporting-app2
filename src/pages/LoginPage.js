 import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import './LoginPage.css';

const mockUsers = {
  'lecturer@luct.com': { pass: '123', role: 'lecturer' },
  'prl@luct.com': { pass: '123', role: 'prl' },
  'pl@luct.com': { pass: '123', role: 'pl' },
  'student@luct.com': { pass: '123', role: 'student' },
};

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  const handleLogin = e => {
    e.preventDefault();
    const user = mockUsers[email.trim()];
    if (!user || user.pass !== pass) return setErr('Invalid email or password');
    setErr('');
    window.location.href = `/${user.role}`;
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="mb-4">Sign In</h2>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={pass} onChange={e => setPass(e.target.value)} required />
          </Form.Group>

          <Button className="w-100" type="submit">Login</Button>
        </Form>

        <div className="hint-box mt-3">
          Demo emails: lecturer@luct.com, prl@luct.com, pl@luct.com, student@luct.com<br />
          Password: 123
        </div>
      </div>
    </div>
  );
};

export default LoginPage;