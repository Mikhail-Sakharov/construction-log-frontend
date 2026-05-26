import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import {MainLayout} from './components/MainLayout/MainLayout';

import {WorkTypes} from './pages/WorkTypes/WorkTypes';
import {LogRecords} from './pages/LogRecords/LogRecords';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LogRecords />} />
          <Route path="/work-types" element={<WorkTypes />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
