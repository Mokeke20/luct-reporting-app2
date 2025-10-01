 import React from 'react';
import { Table, Container } from 'react-bootstrap';

const mockReports = [
  {
    week: 6,
    date: '2025-09-29',
    course: 'Diploma in IT',
    topic: 'React Basics',
    students: 25,
  },
  {
    week: 7,
    date: '2025-10-06',
    course: 'BSc in Business IT',
    topic: 'Node.js APIs',
    students: 30,
  },
];

const ReportList = () => (
  <Container>
    <h4>Submitted Reports</h4>
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Week</th>
          <th>Date</th>
          <th>Course</th>
          <th>Topic</th>
          <th>Students Present</th>
        </tr>
      </thead>
      <tbody>
        {mockReports.map((r, i) => (
          <tr key={i}>
            <td>{r.week}</td>
            <td>{r.date}</td>
            <td>{r.course}</td>
            <td>{r.topic}</td>
            <td>{r.students}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Container>
);

export default ReportList;