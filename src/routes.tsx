import React from 'react';
import { RouteObject } from 'react-router-dom';
import HomePage from './pages/HomePage';

const About: React.FC = () => <div>About</div>;
const Contact: React.FC = () => <div>Contact</div>;

const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
];

export default routes;
