
 import React from 'react';
import PageCard   from '../pages/PageCard';   
import ReportForm from '../Lecturer/ReportForm';   
import ReportList from '../Lecturer/ReportList';   

const LecturerDashboard = () => (
  <>
    <PageCard title="Submit Weekly Report">
      <ReportForm />
    </PageCard>

    <PageCard title="Your Reports">
      <ReportList />
    </PageCard>
  </>
);

export default LecturerDashboard;