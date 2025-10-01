 import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';

const ReportForm = () => {
  const [form, setForm] = useState({
    faculty: '',
    className: '',
    week: '',
    date: '',
    courseName: '',
    courseCode: '',
    lecturerName: '',
    actualStudents: '',
    totalStudents: '',
    venue: '',
    time: '',
    topic: '',
    outcomes: '',
    recommendations: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Report submitted (mock)');
    console.log(form);
  };

  return (
    <Container className="mb-5">
        <Container className="mb-5">
  <h4 className="mb-4">Weekly Lecture Report</h4>
  …
</Container>
      <h4>Submit Weekly Report</h4>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Faculty</Form.Label>
          <Form.Select name="faculty" onChange={handleChange} required>
            <option value="">Select Faculty</option>
            <option>ICT</option>
            <option>Business</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Class Name</Form.Label>
          <Form.Control name="className" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Week</Form.Label>
          <Form.Control type="number" name="week" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Date</Form.Label>
          <Form.Control type="date" name="date" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Course Name</Form.Label>
          <Form.Select name="courseName" onChange={handleChange} required>
            <option value="">Select Course</option>
            <option>Diploma in IT</option>
            <option>Diploma in Business IT</option>
            <option>BSc in Business IT</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Course Code</Form.Label>
          <Form.Control name="courseCode" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Lecturer Name</Form.Label>
          <Form.Control name="lecturerName" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Actual Students Present</Form.Label>
          <Form.Control type="number" name="actualStudents" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Total Registered Students</Form.Label>
          <Form.Control type="number" name="totalStudents" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Venue</Form.Label>
          <Form.Select name="venue" onChange={handleChange} required>
            <option value="">Select Venue</option>
            <option>Lab A</option>
            <option>Lab B</option>
            <option>Lecture Hall 1</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Scheduled Time</Form.Label>
          <Form.Control type="time" name="time" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Topic Taught</Form.Label>
          <Form.Control name="topic" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Learning Outcomes</Form.Label>
          <Form.Control as="textarea" rows={3} name="outcomes" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Recommendations</Form.Label>
          <Form.Control as="textarea" rows={3} name="recommendations" onChange={handleChange} />
        </Form.Group>

        <Button type="submit" variant="primary">Submit Report</Button>
      </Form>
    </Container>
  );
};

export default ReportForm;