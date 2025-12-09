export default function About() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'V_Bowyashree_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="page about">
      <h1>About Me</h1>

      <div className="about-grid">
        <div className="profile-section">
          <img className="profile-photo" src="/profile.jpeg" alt="V. Bowyashree" />
          <button className="btn download-btn" onClick={handleDownloadResume}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
            </svg>
            Download Resume
          </button>
        </div>
        <div className="bio">
          <p>
            Hi, I'm <strong>V. Bowyashree</strong>, a passionate Front-End Developer dedicated to crafting elegant,
            user-friendly web experiences. I enjoy turning creative ideas into clean, responsive designs using modern
            web technologies like HTML, CSS, JavaScript, and React. My goal is to bridge design and functionality to
            create digital experiences that inspire and connect people.
          </p>
          <p className="quote">"Keep learning, keep creating."</p>
        </div>
      </div>
    </section>
  );
}
