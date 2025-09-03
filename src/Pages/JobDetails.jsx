import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, updateJob, deleteJob } = useJobs();
  const job = jobs.find((j) => j.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [editedStatus, setEditedStatus] = useState(job?.status || "");
  const [editedNotes, setEditedNotes] = useState(job?.notes || "");

  if (!job) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-400">
        Job not found.
      </div>
    );
  }

  // Status colors (same as Dashboard)
  const statusColors = {
    Applied: "bg-blue-500 text-white",
    Interviewing: "bg-yellow-500 text-gray-900",
    Offered: "bg-green-500 text-white",
    Rejected: "bg-red-500 text-white",
    Default: "bg-gray-500 text-white",
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      deleteJob(job.id);
      navigate("/");
    }
  };

  const handleSave = () => {
    updateJob(job.id, { status: editedStatus, notes: editedNotes });
    setIsEditing(false);
  };

  return (
    <div className="relative min-h-screen bg-gray-900 text-gray-200 p-6">
      <Link
        to="/"
        className="text-indigo-400 hover:text-indigo-300 font-semibold mb-6 inline-block"
      >
        ← Back to Dashboard
      </Link>

      <div className="max-w-3xl mx-auto bg-gray-800/70 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-gray-700 relative overflow-hidden">
        {/* Glowing border effect */}
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-2xl animate-glow-slow pointer-events-none"></span>
        <span className="absolute inset-0 rounded-2xl border border-white/20 pointer-events-none animate-border-shimmer"></span>

        <h2 className="text-3xl font-bold text-indigo-300 mb-4">{job.company}</h2>
        <p className="text-xl font-medium mb-2">{job.title}</p>

        {/* Status Section */}
        {isEditing ? (
          <div className="flex items-center gap-4 mb-5">
            <select
              className="px-2 py-1 rounded-full font-semibold focus:outline-none text-yellow-600 hover:text-gray-500"
              value={editedStatus}
              onChange={(e) => setEditedStatus(e.target.value)}
            >
              {Object.keys(statusColors).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Notes"
              className="px-4 py-2 rounded-md bg-gray-700 text-gray-200 focus:outline-none flex-1"
              value={editedNotes}
              onChange={(e) => setEditedNotes(e.target.value)}
            />
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-full text-white font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 rounded-full text-white font-semibold"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <span
              className={`inline-block px-4 py-2 text-sm font-semibold rounded-full mb-4 ${
                statusColors[job.status] || statusColors.Default
              }`}
            >
              {job.status}
            </span>
            {job.notes && (
              <p className="text-gray-300 mb-4">
                <span className="font-semibold text-gray-400">Notes:</span>{" "}
                {job.notes}
              </p>
            )}
            <div className="flex gap-4">
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-full text-white font-semibold"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-full text-white font-semibold"
              >
                Delete
              </button>
            </div>
          </>
        )}

        <div className="mt-4 text-gray-300 space-y-2">
          <p>
            <span className="font-semibold text-gray-200">Applied on:</span>{" "}
            {job.date}
          </p>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
