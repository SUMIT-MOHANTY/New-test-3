import React from 'react';
import { RouteObject } from 'react-router-dom';
import HomePage from '@/pages/HomePage';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  // Additional routes can be added here
];

export default routes;
