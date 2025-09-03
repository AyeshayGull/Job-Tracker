import React, { useRef } from "react";
import { Link, Outlet } from "react-router-dom";
import { useJobs } from "../context/JobContext";

const Layout = () => {
  const { jobs, addJob } = useJobs();
  const fileInputRef = useRef(null);

  // Export jobs as JSON
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jobs.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import jobs from JSON
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedJobs = JSON.parse(event.target.result);
        if (Array.isArray(importedJobs)) {
          importedJobs.forEach((job) => {
            if (!job.id) {
              job.id =
                Date.now().toString() +
                Math.random().toString(36).substr(2, 5);
            }
            addJob(job);
          });
          alert("Jobs imported successfully!");
        } else {
          alert("Invalid file format. Expected an array of jobs.");
        }
      } catch {
        alert("Error reading JSON file.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-gray-900 text-gray-200">
      {/* Navbar */}
   <nav className="bg-[#4c3c91] px-6 py-4 flex flex-wrap justify-between items-center shadow-md text-white">
  <h1 className="text-2xl font-bold">Job Tracker</h1>

  {/* Mobile Toggle */}
  <input type="checkbox" id="menu-toggle" className="hidden peer" />
  <label
    htmlFor="menu-toggle"
    className="cursor-pointer md:hidden text-xl"
  >
    ☰
  </label>

  {/* Menu Links */}
  <div className="w-full md:w-auto mt-4 md:mt-0 hidden peer-checked:flex md:flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
    <Link to="/" className="hover:underline">
      Dashboard
    </Link>
    <Link to="/add" className="hover:underline">
      Add Job
    </Link>
    <button
      onClick={handleExport}
      className="bg-[#6c5ce7] px-3 py-1 rounded hover:bg-[#5a4ecf] w-full md:w-auto"
    >
      Export JSON
    </button>
    <button
      onClick={() => fileInputRef.current.click()}
      className="bg-[#6c5ce7] px-3 py-1 rounded hover:bg-[#5a4ecf] w-full md:w-auto"
    >
      Import JSON
    </button>
    <input
      type="file"
      accept="application/json"
      ref={fileInputRef}
      onChange={handleImport}
      className="hidden"
    />
  </div>
</nav>


      {/* Page Content */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
