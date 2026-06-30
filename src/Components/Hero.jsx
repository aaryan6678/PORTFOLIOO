import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-left">
        <h3>Hello, I'm</h3>

        <h1>Aaryan S Pawaskar</h1>

        <h2>
          AIML Student &
          <span> Web Developer</span>
        </h2>

        <p>
          I build modern responsive websites
          using React, JavaScript and Tailwind CSS.
        </p>

        <button>
          Let's Connect
        </button>
      </div>

      <div className="hero-right">
        <img src={profile} alt="profile.jpg"/>
      </div>

    </section>
  );
}

export default Hero;