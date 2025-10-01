import React from 'react';
import { Container, Table, Button } from 'react-bootstrap';

const mockReports = [
  { lecturer: 'Mr. David', week: 6, course: 'Diploma in IT', topic: 'React', status: 'Pending' },
  { lecturer: 'Ms. Elizabeth', week: 7, course: 'BSc Business IT', topic: 'Node.js', status: 'Reviewed' },
];

const PRLDashboard = () => (
  <Container className="p-4">
    <h2>Principal Lecturer Dashboard</h2>
    <Table striped bordered hover className="mt-4">
      <thead>
        <tr>
          <th>Lecturer</th>
          <th>Week</th>
          <th>Course</th>
          <th>Topic</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {mockReports.map((r, i) => (
          <tr key={i}>
            <td>{r.lecturer}</td>
            <td>{r.week}</td>
            <td>{r.course}</td>
            <td>{r.topic}</td>
            <td>{r.status}</td>
            <td>
              <Button size="sm" variant="outline-primary">Review</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Container>
);

export default PRLDashboard;