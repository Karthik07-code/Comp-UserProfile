import React, { useState, useEffect, useMemo } from "react";
import "./dashboard.css";
import Navbar from "./Navbar";
import { calculateProfileCompletion } from "./calculateProfileCompletion";

// A small utility function to format dates for display.
const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function Dashboard() {
  // --- STATE MANAGEMENT ---
  // We use state to hold the user data, loading status, and any potential errors.
  // This is the standard pattern for handling asynchronous data.
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- DATA FETCHING ---

  // useEffect runs after the component mounts. We use it to fetch our data.
  useEffect(() => {
    // The fetch API is used to get the data from our JSON file.
    // When you have a real backend, you'll just replace 'userData.json' with your API endpoint URL, e.g., 'https://api.example.com/user/123'.

    fetch("userData.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setUser(data); // Set the fetched data into our state
        setError(null);
      })
      .catch((error) => {
        setError("The Error is" + error.message); // If an error occurs, we save the error message
        setUser(null);
      })
      .finally(() => {
        setLoading(false); // We set loading to false whether it succeeded or failed
      });
  }, []); // The empty dependency array [] means this effect runs only once.

  //  Calculate  the profileCompletion percentage dynamically
  const profileCompletion = useMemo(() => {
    if (!user) return 0; // Return 0 if there's no user data yet
    return calculateProfileCompletion(user);
  }, [user]); // This will only recalculate when the 'user' object changes

  // --- CONDITIONAL RENDERING ---
  // It's crucial to handle loading and error states to provide a good UX.

  // 1.Is loading true? If yes, show the "Loading..." message and stop right there.
  if (loading) {
    return <div className="loading-state">Loading Profile...</div>;
  }

  // 2.Is there an error? If yes, show the error message and stop.
  if (error) {
    return (
      <div className="error-state">Error: {"Error Happenend : " + error}</div>
    );
  }

  // 3.Is there still no user? This is a safety net. If for some reason we stopped loading but still have no data, we show nothing (null).
  // If data is not loaded for any reason, prevent rendering the component.
  if (!user) {
    return null;
  }

  // Once data is loaded, we de-structure it for easier use in the JSX.
  const {
    personalInfo,
    summary,
    keyInfo,
    workExperience,
    education,
    skills,
    projects,
    certifications,
    resume,
    jobPreferences,
  } = user;

  return (
    <>
      <Navbar user={user} />
      <div className="dashboard">
        <main className="dashboard__main">
          {/* S: Header Section */}
          <header className="dashboard__header card">
            <div className="header__info">
              <img
                src={personalInfo.profilePictureUrl}
                alt={personalInfo.name}
                className="header__profile-pic"
              />
              <div className="header__text">
                <h1 className="header__name">{personalInfo.name}</h1>
                <p className="header__headline">{personalInfo.headline}</p>
                <p className="header__meta">
                  {personalInfo.location} | {personalInfo.totalExperienceYears}{" "}
                  Years of Experience
                </p>
                <div className="header__actions">
                  <button className="btn btn--primary">Update Resume</button>
                  <button className="btn btn--secondary">Update Profile</button>
                </div>
              </div>
            </div>
            <div className="header__completion">
              <div className="progress-bar__container">
                <div
                  className="progress-bar__filler"
                  style={{ "--completion-width": `${profileCompletion}%` }}
                  aria-valuenow={profileCompletion}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  role="progressbar"
                ></div>
              </div>
              <span className="progress-bar__text">
                Profile Completion: {profileCompletion}%
              </span>
            </div>
          </header>
          {/* E: Header Section */}

          {/* --- All other sections remain the same, reading data from the state --- */}

          {/* S: Profile Summary Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Profile Summary</h2>
            <p className="section__content">{summary}</p>
          </section>
          {/* E: Profile Summary Section */}

          {/* S: Work Experience Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Work Experience</h2>
            <div className="section__list">
              {workExperience.map((job) => (
                <div key={job.id} className="list-item">
                  <h3 className="list-item__title">{job.role}</h3>
                  <p className="list-item__subtitle">{job.company}</p>
                  <p className="list-item__meta">{job.duration}</p>
                  <p className="list-item__description">{job.description}</p>
                </div>
              ))}
            </div>
          </section>
          {/* E: Work Experience Section */}

          {/* S: Projects Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Projects</h2>
            <div className="section__list">
              {projects.map((project) => (
                <div key={project.id} className="list-item">
                  <div className="list-item__header">
                    <h3 className="list-item__title">{project.name}</h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="list-item__link"
                    >
                      View Project
                    </a>
                  </div>
                  <p className="list-item__description">
                    {project.description}
                  </p>
                  <div className="tech-stack__container">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-stack__tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
          {/* E: Projects Section */}

          {/* S: Education Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Education</h2>
            <div className="section__list">
              {education.map((edu) => (
                <div key={edu.id} className="list-item">
                  <h3 className="list-item__title">{edu.degree}</h3>
                  <p className="list-item__subtitle">{edu.institution}</p>
                  <p className="list-item__meta">
                    Graduated: {edu.year} | Score: {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* E: Education Section */}
        </main>

        <aside className="dashboard__aside">
          {/* S: Key Information Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Key Information</h2>
            <ul className="key-info__list">
              <li>
                <strong>Current Role:</strong>{" "}
                <span>
                  {keyInfo.currentJob} at {keyInfo.currentCompany}
                </span>
              </li>
              <li>
                <strong>Experience:</strong>{" "}
                <span>{keyInfo.totalExperience}</span>
              </li>
              <li>
                <strong>Current Location:</strong>{" "}
                <span>{keyInfo.currentLocation}</span>
              </li>
              <li>
                <strong>Preferred Locations:</strong>{" "}
                <span>{keyInfo.preferredLocations.join(", ")}</span>
              </li>
              <li>
                <strong>Expected Salary:</strong>{" "}
                <span>{keyInfo.expectedSalary}</span>
              </li>
              <li>
                <strong>Notice Period:</strong>{" "}
                <span>{keyInfo.noticePeriod}</span>
              </li>
            </ul>
          </section>
          {/* E: Key Information Section */}

          {/* S: Skills Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Skills</h2>
            <div className="skills__container">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className={`skill-tag skill-tag--${skill.level.toLowerCase()}`}
                >
                  {skill.name}
                  <span className="skill-tag__level">{skill.level}</span>
                </div>
              ))}
            </div>
          </section>
          {/* E: Skills Section */}

          {/* S: Resume Upload Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Resume</h2>
            <div className="resume-upload__container">
              <p className="resume-upload__filename">{resume.fileName}</p>
              <p className="resume-upload__meta">
                Last Updated: {formatDate(resume.lastUpdated)}
              </p>
              <label htmlFor="resume-upload" className="btn btn--secondary">
                Upload New
              </label>
              <input
                type="file"
                id="resume-upload"
                accept=".pdf,.doc,.docx"
                hidden
              />
            </div>
          </section>
          {/* E: Resume Upload Section */}

          {/* S: Job Preferences Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Job Preferences</h2>
            <ul className="key-info__list">
              <li>
                <strong>Job Type:</strong>{" "}
                <span>{jobPreferences.jobType.join(", ")}</span>
              </li>
              <li>
                <strong>Industry:</strong>{" "}
                <span>{jobPreferences.industry.join(", ")}</span>
              </li>
              <li>
                <strong>Role:</strong>{" "}
                <span>{jobPreferences.role.join(", ")}</span>
              </li>
              <li>
                <strong>Salary Range:</strong>{" "}
                <span>{jobPreferences.expectedSalaryRange}</span>
              </li>
            </ul>
          </section>
          {/* E: Job Preferences Section */}

          {/* S: Certifications Section */}
          <section className="dashboard__section card">
            <h2 className="section__title">Certifications</h2>
            <div className="section__list">
              {certifications.map((cert) => (
                <div key={cert.id} className="list-item">
                  <h3 className="list-item__title">{cert.name}</h3>
                  <p className="list-item__subtitle">{cert.authority}</p>
                  <p className="list-item__meta">Issued: {cert.date}</p>
                </div>
              ))}
            </div>
          </section>
          {/* E: Certifications Section */}
        </aside>
      </div>
    </>
  );
}
