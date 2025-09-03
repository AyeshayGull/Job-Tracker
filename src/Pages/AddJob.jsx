import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Applied");
  const [date, setDate] = useState("");

  const { addJob } = useJobs();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !company) {
      alert("Please fill out all required fields.");
      return;
    }

    const newJob = {
      id: Date.now(),
      title,
      company,
      status,
      date,
    };

    addJob(newJob); // ✅ Now uses context instead of localStorage
    navigate("/");  // Redirect back to Dashboard
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Add Job</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-xl shadow-lg space-y-5"
      >
        {/* Job Title */}
        <div>
          <label className="block text-gray-300 mb-2">Job Title*</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Frontend Developer"
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-gray-300 mb-2">Company*</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Google"
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-300 mb-2">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option>Applied</option>
            <option>Interviewing</option>
            <option>Offered</option>
            <option>Rejected</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-gray-300 mb-2">Application Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition text-white font-semibold shadow-md"
        >
          Save Job
        </button>
      </form>
    </div>
  );
};

export default AddJob;
