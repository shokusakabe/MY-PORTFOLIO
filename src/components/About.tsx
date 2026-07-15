import './About.css';

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="section-content">
        <div className="about-grid">
          <div className="about-header">
            <h2 className="section-title">ABOUT ME</h2>
            <p className="about-subtitle">A passionate student developer from the Philippines.</p>
          </div>
          <div className="about-text">
            <p>
              Hello! I'm <strong>Arthur General</strong>, currently a 4th-year student at <strong>Davao del Norte State College</strong>. My journey into software development began with a curiosity for how digital things work. Since then, I've been diving into code, building intuitive and functional web applications while constantly eager to learn more.
            </p>
            <p>
              Balancing my studies with personal projects, I thrive on turning complex problems into clean, accessible user interfaces. When I'm not coding or studying for my classes, you'll probably find me exploring new web technologies, experimenting with design layouts, or enjoying a good cup of coffee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
