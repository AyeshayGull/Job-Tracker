import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

const Dashboard = () => {
  const { jobs } = useJobs();
  const [searchQuery, setSearchQuery] = useState("");
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    let animationId;
    let hue = 0;
    let scrollOffset = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("scroll", () => {
      scrollOffset = window.scrollY * 0.2;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
      draw() {
        ctx.fillStyle = "rgba(138, 43, 226, 0.4)";
        ctx.beginPath();
        ctx.arc(this.x, this.y + scrollOffset, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = (count = 80) => {
      particlesArray = [];
      for (let i = 0; i < count; i++) {
        particlesArray.push(new Particle());
      }
    };

    const connectParticles = () => {
      const maxDistance = 120;
      particlesArray.forEach((a, indexA) => {
        for (let indexB = indexA + 1; indexB < particlesArray.length; indexB++) {
          const b = particlesArray[indexB];
          const dx = a.x - b.x;
          const dy = a.y - (b.y + scrollOffset) + (a.y + scrollOffset - (b.y + scrollOffset));
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < maxDistance) {
            ctx.strokeStyle = `hsla(${hue}, 80%, 60%, ${1 - distance / maxDistance})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y + scrollOffset);
            ctx.lineTo(b.x, b.y + scrollOffset);
            ctx.stroke();
          }
        }
      });
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      hue += 0.5;
      if (hue > 360) hue = 0;
      animationId = requestAnimationFrame(animateParticles);
    };

    initParticles();
    animateParticles();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  // Map status to pill colors
  const statusColors = {
    Applied: "bg-blue-500 text-white",
    Interviewing: "bg-yellow-500 text-gray-900",
    Offered: "bg-green-500 text-white",
    Rejected: "bg-red-500 text-white",
    Default: "bg-gray-500 text-white",
  };

  // Filter jobs based on search
  const filteredJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative">
      {/* Particle Background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Dashboard Content */}
      <div className="relative z-10 px-4 py-6">
        <h2 className="text-3xl font-bold mb-6 text-indigo-200 animate-fadeIn">
          Dashboard
        </h2>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by company, title, or status..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 rounded-xl border border-gray-500 bg-gray-800/60 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>

        {filteredJobs.length === 0 ? (
          <p className="text-gray-400">No jobs match your search.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                className="group relative block bg-gray-800/60 backdrop-blur-md text-gray-200 border border-gray-500 p-6 rounded-2xl shadow-lg transform transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:shadow-2xl overflow-hidden"
              >
                {/* Multi-color flowing glow */}
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-2xl animate-glow-slow pointer-events-none"></span>

                {/* Inner border shimmer */}
                <span className="absolute inset-0 rounded-2xl border border-white/20 pointer-events-none animate-border-shimmer"></span>

                {/* Card Content */}
                <div className="relative">
                  <h2 className="text-xl font-bold text-indigo-200 mb-2">
                    {job.company}
                  </h2>
                  <p className="text-lg font-medium text-gray-200 mb-2">{job.title}</p>

                  {/* Status Pill */}
                  <span
                    className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-2 ${
                      statusColors[job.status] || statusColors.Default
                    }`}
                  >
                    {job.status}
                  </span>

                  <p className="text-xs text-gray-300">Applied: {job.date}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
