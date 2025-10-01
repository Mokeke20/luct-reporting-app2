import React from 'react';
import { Container, Table, Button } from 'react-bootstrap';

const mockCourses = [
  { name: 'Diploma in IT', code: 'DIT101', lecturer: 'Mr. Vincent', modules: 4 },
  { name: 'BSc Business IT', code: 'BBIT201', lecturer: 'Ms. joyce', modules: 6 },
];

const PLDashboard = () => (
  <Container className="p-4">
    <h2>Program Leader Dashboard</h2>
    <Table striped bordered hover className="mt-4">
      <thead>
        <tr>
          <th>Course</th>
          <th>Code</th>
          <th>Lecturer</th>
          <th>Modules</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {mockCourses.map((c, i) => (
          <tr key={i}>
            <td>{c.name}</td>
            <td>{c.code}</td>
            <td>{c.lecturer}</td>
            <td>{c.modules}</td>
            <td>
              <Button size="sm" variant="outline-success">Manage</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Container>
);

export default PLDashboard;