import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./Pages/Dashboard";
import AddJob from "./Pages/AddJob";
import JobDetails from "./Pages/JobDetails";
import { JobProvider } from "./context/JobContext";

const App = () => {
  return (
    <JobProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="add" element={<AddJob />} />
            <Route path="jobs/:id" element={<JobDetails />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </JobProvider>
  );
};

export default App;
