import { useState } from "react";
import { useRef } from "react";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Info({ Handlesubmit, person, setperson, disabled }) {
  return (
    <form onSubmit={Handlesubmit} className="form">
      <div className="field">
        <label className="field-label">Name</label>
        <input
          type="text"
          className="field-input"
          value={person.name}
          onChange={(e) => setperson({ ...person, name: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Gmail</label>
        <input
          type="text"
          className="field-input"
          value={person.gmail}
          onChange={(e) => setperson({ ...person, gmail: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Phone</label>
        <input
          type="text"
          className="field-input"
          value={person.phone}
          onChange={(e) => setperson({ ...person, phone: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">GitHub</label>
        <input
          type="text"
          className="field-input"
          value={person.github}
          onChange={(e) => setperson({ ...person, github: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">About</label>
        <textarea
          className="field-input field-textarea"
          value={person.about}
          onChange={(e) => setperson({ ...person, about: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Education</label>
        <input
          type="text"
          className="field-input"
          value={person.education}
          onChange={(e) => setperson({ ...person, education: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Skills</label>
        <textarea
          className="field-input field-textarea"
          value={person.skills}
          onChange={(e) => setperson({ ...person, skills: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Projects</label>
        <textarea
          className="field-input field-textarea"
          value={person.projects}
          onChange={(e) => setperson({ ...person, projects: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="field-label">Certificates</label>
        <textarea
          className="field-input field-textarea"
          value={person.certificates}
          onChange={(e) => setperson({ ...person, certificates: e.target.value })}
        />
      </div>

      <button type="submit" className="submit-btn" disabled={disabled}>
        Submit
      </button>
    </form>
  );
}

function App() {
  const [person, setperson] = useState({
    name: "Eshaan Krishna Ojha",
    gmail: "eshaan.ojha1@gmail.com",
    phone: "6397513713",
    about:
      "Second-year Computer Science student interested in full-stack web development...",
    github: "github.com/EshaanOjha",
    education: "Manipal-U, IITM-BS",
    skills: "Full Stack Development, C++, Python",
    projects: "Todo App, CV Builder, RaspAP Router",
    certificates: "CS50, Claude Code 101, Git & GitHub",
  });


  function Handlesubmit(e) {
    e.preventDefault();
  }

  const resumeRef = useRef();

    async function downloadPDF() {
    const element = resumeRef.current;

    const canvas = await html2canvas(element, {
      scale: 2, // Better quality
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save("resume.pdf");
  }

  return (




    <div id="rootdiv">
      <Info
        Handlesubmit={Handlesubmit}
        person={person}
        setperson={setperson}
      />
      <button onClick={downloadPDF}>
        Download PDF
      </button>
      <div className="resume pane" ref={resumeRef}>
        <h2 className="name">{person.name}</h2>

        <div className="contact">
          {person.gmail} | {person.phone} | {person.github}
        </div>

        <div className="section">
          <h3 className="section-title">About</h3>
          <p className="section-body">{person.about}</p>
        </div>

        <div className="section">
          <h3 className="section-title">Education</h3>
          <p className="section-body">{person.education}</p>
        </div>

        <div className="section">
          <h3 className="section-title">Skills</h3>
          <p className="section-body">{person.skills}</p>
        </div>

        <div className="section">
          <h3 className="section-title">Projects</h3>
          <p className="section-body">{person.projects}</p>
        </div>

        <div className="section">
          <h3 className="section-title">Certificates</h3>
          <p className="section-body">{person.certificates}</p>
        </div>
      </div>
    </div>
  );
}

export default App;