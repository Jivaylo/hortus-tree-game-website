
import "./index.css";
import "./App.css";

const teamMembers = [
  { name: "Team Member 01", role: "Coming soon", number: "01" },
  { name: "Team Member 02", role: "Coming soon", number: "02" },
  { name: "Team Member 03", role: "Coming soon", number: "03" },
  { name: "Team Member 04", role: "Coming soon", number: "04" },
  { name: "Team Member 05", role: "Coming soon", number: "05" },
];

function App() {
  function handleContact(event) {
    event.preventDefault();

    const form = event.target;
    const name = form.elements.name.value;
    const email = form.elements.email.value;
    const message = form.elements.message.value;

    const subject = encodeURIComponent("Website feedback");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="website">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          game<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#team">Our Team</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#play" className="nav-button">
          Play Game <span>↗</span>
        </a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="tag-dot"></span>
              A NEW EXPERIENCE IS GROWING
            </div>

            <h1>
              Discover a
              <br />
              world of
              <br />
              <span>possibilities.</span>
            </h1>

            <p className="hero-description">
              Explore nature, discover fascinating trees and learn through
              an interactive experience.
            </p>

            <div className="hero-buttons">
              <a href="#about" className="primary-button">
                Discover more ↗
              </a>

              <a href="#team" className="secondary-button">
                Meet the team
              </a>
            </div>
          </div>

          <div className="hero-decoration decoration-one">✳</div>
          <div className="hero-decoration decoration-two">✿</div>

          <div className="hero-bottom">
            <span>CREATED WITH CURIOSITY</span>
            <span>INSPIRED BY NATURE © 2026</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="section-label">
            <span>01</span> ABOUT THE PROJECT
          </div>

          <div className="about-content">
            <div>
              <h2>
                A little idea.
                <br />
                <span>A growing adventure.</span>
              </h2>
            </div>

            <div className="about-text">
              <p>
                Discover the fascinating world of trees through an
                interactive experience inspired by Hortus Botanicus Haren.
              </p>

              <p>
                Explore environmental conditions such as temperature,
                sunlight, wind and humidity.
              </p>

              <p>
                Experiment with different conditions and discover how
                they influence the trees around us.
              </p>
            </div>
          </div>
        </section>

        {/* PLAY GAME */}
        <section className="play-section" id="play">
          <div className="section-label">
            <span>02</span> THE GAME
          </div>

          <div className="play-heading">
            <h2>
              Ready to grow <span>your tree?</span>
            </h2>

            <p>
              Take on the Tree Challenge! Adjust the environmental
              conditions and see how closely your creation matches
              the needs of a real tree.
            </p>
          </div>

       
<a
  href="/tree-game/index.html"
  target="_blank"
  rel="noopener noreferrer"
  className="launch-game-button"
>
  Play the Tree Challenge ↗
</a>

<p className="game-note">
  Opens the game in a new tab. Best experienced on mobile.
</p>

        </section>

        {/* TEAM */}
        <section className="team-section" id="team">
          <div className="section-label">
            <span>03</span> THE PEOPLE BEHIND IT
          </div>

          <div className="team-heading">
            <h2>
              Meet the <span>team.</span>
            </h2>
            <p>
              A group of creative minds bringing an idea to life.
            </p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <div className="team-card" key={member.number}>
                <div className="team-image">
                  <span>{member.number}</span>
                  <div className="team-placeholder">✳</div>
                </div>

                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-label">
            <span>04</span> GET IN TOUCH
          </div>

          <div className="contact-layout">
            <div className="contact-intro">
              <h2>
                Have something
                <br />
                <span>to share?</span>
              </h2>

              <p>
                We'd love to hear your thoughts!
                Send us your feedback, questions or ideas.
              </p>

              <div className="contact-decoration">✿</div>
            </div>

            <form className="contact-form" onSubmit={handleContact}>
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />

              <label htmlFor="email">Your email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us what you think..."
                rows="5"
                required
              />

              <button type="submit" className="submit-button">
                Send message ↗
              </button>

              <small>
                Your email application will open when you send a message.
              </small>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          game<span>.</span>
        </a>

        <p>Made with curiosity and creativity.</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
