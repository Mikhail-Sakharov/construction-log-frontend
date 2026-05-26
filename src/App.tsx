import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import {MainLayout} from './components/MainLayout/MainLayout';

import {WorkTypes} from './pages/WorkTypes/WorkTypes';
import {LogRecords} from './pages/LogRecords/LogRecords';

import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LogRecords />} />
          <Route path="/work-types" element={<WorkTypes />} />
        </Routes>
      </MainLayout>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </BrowserRouter>
  );
};

export default App;
