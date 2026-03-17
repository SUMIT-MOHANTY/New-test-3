import React from 'react';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import routes from './routes';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      {useRoutes(routes)}
    </BrowserRouter>
  );
};

export default App;
