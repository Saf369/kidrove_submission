import React from 'react';
import SiteNavbar from '../components/SiteNavbar';
import SiteFooter from '../components/SiteFooter';
import Hero from '../components/Hero';
import WorkshopDetails from '../components/WorkshopDetails';
import LearningOutcomes from '../components/LearningOutcomes';
import WorkshopFAQ from '../components/WorkshopFAQ';
import RegistrationForm from '../components/RegistrationForm';

const WorkshopPage: React.FC = () => (
  <div className="min-h-screen antialiased">
    <SiteNavbar />
    <main>
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
      <WorkshopFAQ />
      <RegistrationForm />
    </main>
    <SiteFooter />
  </div>
);

export default WorkshopPage;
