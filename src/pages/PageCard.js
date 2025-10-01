import React from 'react';
import { Container } from 'react-bootstrap';

const PageCard = ({ title, children }) => (
  <Container className="py-5">
    <div className="card p-4">
      {title && <h3 className="mb-4">{title}</h3>}
      {children}
    </div>
  </Container>
);

export default PageCard;