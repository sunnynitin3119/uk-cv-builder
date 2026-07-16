"use client";

import { useState } from "react";

type FieldProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: string;
};

function Field({
  label,
  value,
  placeholder,
  onChange,
  type = "text",
}: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

type TextAreaFieldProps = FieldProps & {
  rows: number;
  hint?: string;
};

function TextAreaField({
  label,
  value,
  placeholder,
  onChange,
  rows,
  hint,
}: TextAreaFieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      {hint && <small>{hint}</small>}
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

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

  return (
    <main className="app-shell">
      <header className="topbar print-hidden">
        <a className="brand" href="#" aria-label="UK CV Builder home">
          <span className="brand-mark">CV</span>
          <span>UK CV Builder</span>
        </a>
        <span className="topbar-note">Free · Private · ATS-friendly</span>
      </header>

      <section className="hero print-hidden">
        <p className="eyebrow">Built for UK job applications</p>
        <h1>Create a polished CV in minutes.</h1>
        <p>
          Add your details, preview every change instantly, then save a clean,
          recruiter-friendly PDF.
        </p>
      </section>

      <div className="workspace">
        <aside className="editor print-hidden">
          <div className="panel-heading">
            <div>
              <p className="step-label">Your details</p>
              <h2>Build your CV</h2>
            </div>
            <span className="live-badge">Live preview</span>
          </div>

          <section className="form-section">
            <h3>Contact information</h3>
            <div className="field-grid">
              <Field label="Full name" value={name} placeholder="e.g. Alex Morgan" onChange={setName} />
              <Field label="Email address" type="email" value={email} placeholder="alex@example.com" onChange={setEmail} />
              <Field label="Phone number" type="tel" value={phone} placeholder="+44 7700 900000" onChange={setPhone} />
              <Field label="Location" value={location} placeholder="London, UK" onChange={setLocation} />
              <Field label="LinkedIn" type="url" value={linkedin} placeholder="https://linkedin.com/in/..." onChange={setLinkedin} />
              <Field label="GitHub / portfolio" type="url" value={github} placeholder="https://github.com/..." onChange={setGithub} />
            </div>
          </section>

          <section className="form-section">
            <h3>Professional profile</h3>
            <TextAreaField
              label="Summary"
              hint="Aim for 3–4 concise lines tailored to the role."
              rows={4}
              value={summary}
              placeholder="Results-focused software engineer with..."
              onChange={setSummary}
            />
          </section>

          <section className="form-section">
            <h3>Experience and qualifications</h3>
            <TextAreaField label="Work experience" hint="Include job title, company, dates and measurable achievements." rows={7} value={experience} placeholder={"Software Engineer — Company Name | 2023–Present\n• Improved application performance by 35%..."} onChange={setExperience} />
            <TextAreaField label="Education" rows={4} value={education} placeholder={"BSc Computer Science — University Name | 2020–2023\nFirst Class Honours"} onChange={setEducation} />
            <TextAreaField label="Selected projects" rows={5} value={projects} placeholder={"Project name — One-line description\n• Technology used and outcome achieved"} onChange={setProjects} />
            <TextAreaField label="Key skills" hint="Separate skills with commas or group them by category." rows={3} value={skills} placeholder="TypeScript, React, Next.js, Node.js, PostgreSQL" onChange={setSkills} />
          </section>

          <button className="download-button" onClick={() => window.print()}>
            <span>Download as PDF</span>
            <span aria-hidden="true">↓</span>
          </button>
          <p className="privacy-note">Your information stays in your browser and is never uploaded.</p>
        </aside>

        <section className="preview-column">
          <div className="preview-toolbar print-hidden">
            <span>CV preview</span>
            <span>A4 · ATS-friendly</span>
          </div>

          <article className="cv-page">
            <header className="cv-header">
              <h2>{name || "Your Name"}</h2>
              <div className="contact-line">
                <span>{email || "email@example.com"}</span>
                {phone && <span>{phone}</span>}
                {location && <span>{location}</span>}
              </div>
              {(linkedin || github) && (
                <div className="link-line">
                  {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                  {github && <a href={github} target="_blank" rel="noreferrer">GitHub / Portfolio</a>}
                </div>
              )}
            </header>

            <CvSection title="Professional Profile" content={summary} placeholder="A concise professional summary will appear here." />
            <CvSection title="Work Experience" content={experience} placeholder="Your roles, responsibilities and achievements will appear here." />
            <CvSection title="Education" content={education} placeholder="Your qualifications and education history will appear here." />
            <CvSection title="Selected Projects" content={projects} placeholder="Your most relevant projects will appear here." />
            <CvSection title="Key Skills" content={skills} placeholder="Your key technical and professional skills will appear here." />
          </article>
        </section>
      </div>

      <footer className="footer print-hidden">
        <span>UK CV Builder</span>
        <span>Simple, professional CVs for your next opportunity.</span>
      </footer>
    </main>
  );
}

function CvSection({
  title,
  content,
  placeholder,
}: {
  title: string;
  content: string;
  placeholder: string;
}) {
  return (
    <section className="cv-section">
      <h3>{title}</h3>
      <p className={!content ? "placeholder" : ""}>{content || placeholder}</p>
    </section>
  );
}
