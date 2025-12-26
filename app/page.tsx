"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");

  const [summary, setSummary] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [projects, setProjects] = useState("");
  const [skills, setSkills] = useState("");

  const generatePDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* ================= FORM ================= */}
        <div className="bg-white p-6 rounded shadow print:hidden">
          <h1 className="text-2xl font-bold mb-4">UK CV Builder</h1>

          <input
            className="border p-2 w-full mb-3"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Location (City, Country)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="LinkedIn URL"
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-4"
            placeholder="GitHub URL"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-3"
            rows={4}
            placeholder="Professional Summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-3"
            rows={4}
            placeholder="Education"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-3"
            rows={6}
            placeholder="Work Experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-3"
            rows={4}
            placeholder="Projects"
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-4"
            rows={3}
            placeholder="Skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <button
            onClick={generatePDF}
            className="bg-black text-white px-6 py-2"
          >
            Download CV (PDF)
          </button>
        </div>

        {/* ================= CV PREVIEW ================= */}
        <div className="bg-white p-10 shadow text-black print-area">
          <h2 className="text-3xl font-bold text-center">
            {name || "Your Name"}
          </h2>

          <p className="text-sm text-center text-gray-700 mt-1">
            {email || "email@example.com"}{" "}
            {phone && ` | ${phone}`}{" "}
            {location && ` | ${location}`}
          </p>

          {(linkedin || github) && (
            <p className="text-sm text-center mt-1">
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  className="underline mr-3"
                >
                  LinkedIn
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  className="underline"
                >
                  GitHub
                </a>
              )}
            </p>
          )}

          <hr className="my-4" />

          {/* SUMMARY */}
          <section className="mb-4">
            <h3 className="font-bold uppercase mb-1">Summary</h3>
            <p className="text-sm whitespace-pre-line">
              {summary ||
                "Professional summary will appear here."}
            </p>
          </section>

          {/* EDUCATION */}
          <section className="mb-4">
            <h3 className="font-bold uppercase mb-1">Education</h3>
            <p className="text-sm whitespace-pre-line">
              {education ||
                "Education details will appear here."}
            </p>
          </section>

          {/* EXPERIENCE */}
          <section className="mb-4">
            <h3 className="font-bold uppercase mb-1">
              Work Experience
            </h3>
            <p className="text-sm whitespace-pre-line">
              {experience ||
                "Work experience will appear here."}
            </p>
          </section>

          {/* PROJECTS */}
          <section className="mb-4">
            <h3 className="font-bold uppercase mb-1">Projects</h3>
            <p className="text-sm whitespace-pre-line">
              {projects ||
                "Projects will appear here."}
            </p>
          </section>

          {/* SKILLS */}
          <section>
            <h3 className="font-bold uppercase mb-1">
              Skills
            </h3>
            <p className="text-sm whitespace-pre-line">
              {skills ||
                "Skills will appear here."}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}