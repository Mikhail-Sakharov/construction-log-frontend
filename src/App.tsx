import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import {MainLayout} from './components/MainLayout/MainLayout';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<h1>QWE</h1>} />
          <Route path="/work-types" element={<h1>ASD</h1>} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
