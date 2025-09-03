import React, { createContext, useContext, useState, useEffect } from "react";

const JobContext = createContext();
export const useJobs = () => useContext(JobContext);

// Helper function to generate a random date within last 30 days
const getRandomRecentDate = () => {
  const today = new Date();
  const pastDays = Math.floor(Math.random() * 30); // 0 to 29 days ago
  const randomDate = new Date(today);
  randomDate.setDate(today.getDate() - pastDays);
  return randomDate.toISOString().split("T")[0]; // YYYY-MM-DD
};

// Default dummy jobs
const defaultJobs = [
  {
    id: "1",
    company: "NeuroTech Labs",
    title: "AI Solutions Architect",
    status: "Applied",
    date: getRandomRecentDate(),
    notes: "Excited about AI projects."
  },
  {
    id: "2",
    company: "BlockWorks",
    title: "Blockchain Developer",
    status: "Interviewing",
    date: getRandomRecentDate(),
    notes: "Second round scheduled."
  },
  {
    id: "3",
    company: "QuantumSoft",
    title: "Quantum Computing Researcher",
    status: "Offered",
    date: getRandomRecentDate(),
    notes: "Offer received, reviewing package."
  },
  {
    id: "4",
    company: "SkyNet Innovations",
    title: "DevOps Engineer",
    status: "Rejected",
    date: getRandomRecentDate(),
    notes: "Rejected due to limited experience."
  },
  // {
  //   id: "5",
  //   company: "MetaVerse Studios",
  //   title: "AR/VR Developer",
  //   status: "Applied",
  //   date: getRandomRecentDate(),
  //   notes: "Portfolio submitted, awaiting response."
  // },
  // {
  //   id: "6",
  //   company: "CloudNova",
  //   title: "Cloud Solutions Engineer",
  //   status: "Interviewing",
  //   date: getRandomRecentDate(),
  //   notes: "Technical interview tomorrow."
  // },
];

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("jobs");
    try {
      const parsed = stored ? JSON.parse(stored) : null;
      if (parsed && parsed.length > 0) {
        setJobs(parsed);
      } else {
        setJobs(defaultJobs);
        localStorage.setItem("jobs", JSON.stringify(defaultJobs));
      }
    } catch (err) {
      // In case localStorage has bad data, reset it
      setJobs(defaultJobs);
      localStorage.setItem("jobs", JSON.stringify(defaultJobs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs([...jobs, { ...job, id: Date.now().toString() }]);
  };

  const updateJob = (id, updatedJob) => {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, ...updatedJob } : job)));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
};
