
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Heart,
  BookOpen,
  HandHeart,
  Users,
} from "lucide-react";
import "./App.css";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Give", "give"],
  ["Teach", "teach"],
  ["Support", "support"],
  ["Connect", "connect"],
  ["Our Impact", "impact"],
  ["Contact", "contact"],
];

const pillars = [
  {
    id: "give",
    number: "01",
    name: "Give",
    icon: Heart,
    headline: "A little given. A life touched.",
    description:
      "Share what you can to support someone who needs it. Generosity is not measured by how much we give, but by how much it means to someone. Every thoughtful contribution can create hope.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=85",
    label: "GENEROSITY IN ACTION",
  },
  {
    id: "teach",
    number: "02",
    name: "Teach",
    icon: BookOpen,
    headline: "Share knowledge. Shape tomorrow.",
    description:
      "Share your knowledge, experience and skills to empower others. A lesson can change a direction. A skill can unlock a future. What you know today could shape someone else's tomorrow.",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1800&q=85",
    label: "KNOWLEDGE WITHOUT BORDERS",
  },
  {
    id: "support",
    number: "03",
    name: "Support",
    icon: HandHeart,
    headline: "Be there. Make it matter.",
    description:
      "Be there for people through time, effort and meaningful action. Sometimes people do not need grand gestures. They need someone who listens, understands and stands beside them.",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=85",
    label: "CARE THAT MOVES PEOPLE",
  },
  {
    id: "connect",
    number: "04",
    name: "Connect",
    icon: Users,
    headline: "Together, we go further.",
    description:
      "Bring people together around opportunities to create positive change. The right connection can start a collaboration, open a door and make a stronger community.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=85",
    label: "THE POWER OF TOGETHERNESS",
  },
];

const beliefs = [
  {
    number: "01",
    title: "Giving should be accessible.",
    description:
      "Everyone should have an opportunity to contribute, regardless of how much they have.",
  },
  {
    number: "02",
    title: "Knowledge should be shared.",
    description:
      "What we know can change what someone else becomes. Sharing knowledge creates opportunity.",
  },
  {
    number: "03",
    title: "Kindness should create action.",
    description:
      "Good intentions matter, but meaningful action is what creates lasting change.",
  },
  {
    number: "04",
    title: "Impact should be collective.",
    description:
      "When individuals come together, small contributions can create extraordinary outcomes.",
  },
];

const impactItems = [
  "A student can access knowledge from someone willing to teach.",
  "A family can find support during a difficult time.",
  "Someone with resources can help someone with a genuine need.",
  "A professional can share experience to shape another person's future.",
  "Individuals can come together to make their communities stronger.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const scrollToForm = () => {
    closeMenu();
    document.getElementById("contact-form-page")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          SAGOH<span>.</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map(([name, id]) => (
            <a href={`#${id}`} key={id} onClick={closeMenu}>
              {name}
            </a>
          ))}
        </nav>

        <a href="#get-involved" className="nav-cta">
          BE PART OF THE JOURNEY <ArrowUpRight size={14} />
        </a>
      </header>

      {/* HOME / HERO */}
      <section className="hero-wrap" id="home">
        <div className="hero">
          <motion.div
            className="hero-photo"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          <div className="hero-tint" />

          <div className="hero-top">
            <span>TECHNOLOGY FOR GOOD</span>
            <span>HUMANITY AT HEART</span>
            <span>EST. WITH PURPOSE</span>
          </div>

          <div className="hero-main">
            <motion.div
              className="hero-title"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="hero-kicker">
                A LITTLE GOOD. A LASTING IMPACT.
              </p>

              <h1>SAGOH</h1>

              <p className="hero-tagline">
                The world doesn't need more spectators.
                <br />
                It needs more people who care.
              </p>

              <p className="hero-description">
                Every act of kindness matters. Every shared skill creates
                an opportunity. Every helping hand has the power to change
                a life.
              </p>

              <div className="hero-actions">
                <a href="#get-involved" className="hero-primary">
                  Join the Movement <ArrowUpRight size={16} />
                </a>

                <a href="#about" className="hero-secondary">
                  Discover Our Purpose <ArrowDown size={15} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-aside"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <span className="aside-line" />
              <p className="aside-number">01 / OUR PURPOSE</p>

              <h2>
                Make good
                <br />
                mean something.
              </h2>

              <p>
                A place for people who believe kindness, knowledge and
                connection can move the world forward.
              </p>

              <a href="#about" className="light-link">
                DISCOVER OUR STORY <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </div>

          <div className="hero-bottom">
            <span>PEOPLE. PURPOSE. POSSIBILITY.</span>

            <a href="#about">
              EXPLORE SAGOH <ArrowDown size={14} />
            </a>

            <span>SCROLL TO DISCOVER</span>
          </div>
        </div>

        <div className="hero-caption">
          <span>FIG. 001</span>
          <p>Technology for good. Humanity at heart.</p>
          <span>THE SAGOH MOVEMENT</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section section-space" id="about">
        <Reveal className="about-heading">
          <p className="eyebrow">01 / ABOUT SAGOH</p>

          <h2>
            The world changes
            <br />
            when <em>we care enough</em>
            <br />
            to take action.
          </h2>
        </Reveal>

        <Reveal className="about-description">
          <span className="small-ornament">✳</span>

          <p className="about-big">
            We believe humanity grows stronger when we give more than
            we take.
          </p>

          <p>
            The world is full of people who want to make a difference.
            Some have resources to share. Some have knowledge to pass on.
            Some have time to give. And some simply need someone to believe
            in them.
          </p>

          <p>
            SAGOH brings people, possibilities and purpose together.
            Through technology and collective human effort, we aim to turn
            good intentions into meaningful connections.
          </p>

          <a href="#philosophy" className="dark-link">
            WHAT WE BELIEVE <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* HUMANITY STATEMENT */}
      <section className="statement-section">
        <img
          src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2200&q=85"
          alt="People working together for a positive purpose"
          loading="lazy"
        />

        <div className="statement-overlay" />

        <Reveal className="statement-copy">
          <p className="eyebrow light-eyebrow">
            A SHARED HUMAN PURPOSE
          </p>

          <h2>
            Different lives.
            <br />
            Different stories.
            <br />
            <em>One shared humanity.</em>
          </h2>

          <p>
            We are not just building connections. We are building a
            culture of giving back.
          </p>
        </Reveal>

        <span className="image-label">SAGOH / 002</span>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy section-space" id="philosophy">
        <Reveal>
          <p className="eyebrow">02 / OUR PHILOSOPHY</p>

          <h2 className="section-title">
            What if success was measured
            <br />
            by <em>the lives we touch?</em>
          </h2>

          <p className="philosophy-intro">
            There is another measure of success that deserves equal
            importance: the difference we make in the lives of others.
          </p>
        </Reveal>

        <div className="beliefs">
          {beliefs.map((belief) => (
            <Reveal className="belief" key={belief.number}>
              <span>{belief.number}</span>
              <h3>{belief.title}</h3>
              <p>{belief.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PILLAR INTRO */}
      <section className="pillar-intro">
        <Reveal>
          <p className="eyebrow">
            03 / FOUR WAYS TO MAKE A DIFFERENCE
          </p>

          <h2>
            Good can begin
            <br />
            <em>with anyone.</em>
          </h2>

          <p>
            Everyone has something valuable to give. Discover the way
            that feels right to you.
          </p>
        </Reveal>
      </section>

      {/* FOUR PILLARS */}
      {pillars.map((pillar, index) => {
        const Icon = pillar.icon;

        return (
          <section
            className={`pillar ${index % 2 === 1 ? "reverse" : ""}`}
            id={pillar.id}
            key={pillar.id}
          >
            <Reveal className="pillar-image">
              <img
                src={pillar.image}
                alt={`${pillar.name} - SAGOH`}
                loading="lazy"
              />

              <span className="pillar-image-label">
                {pillar.label}
              </span>

              <span className="pillar-image-number">
                {pillar.number}
              </span>
            </Reveal>

            <Reveal className="pillar-text">
              <p className="eyebrow">
                SAGOH / {pillar.number}
              </p>

              <div className="pillar-icon">
                <Icon size={23} strokeWidth={1.5} />
              </div>

              <h2>
                {pillar.name}
                <span>.</span>
              </h2>

              <h3>{pillar.headline}</h3>

              <p>{pillar.description}</p>

              <button
                className="round-arrow"
                onClick={scrollToForm}
                aria-label={`Connect with SAGOH about ${pillar.name}`}
              >
                <ArrowUpRight size={22} />
              </button>

              <span className="pillar-foot">
                FOUR PILLARS. ONE PURPOSE.
              </span>
            </Reveal>
          </section>
        );
      })}

      {/* VISION AND MISSION */}
      <section className="mission-section" id="mission">
        <Reveal className="mission-heading">
          <p className="eyebrow">04 / OUR VISION & MISSION</p>

          <h2>
            A world united by
            <br />
            <em>shared humanity.</em>
          </h2>

          <p>
            We envision a world where sharing aspirations inspires
            human oneness, and technology bridges compassion and action.
          </p>
        </Reveal>

        <div className="mission-grid">
          <Reveal className="mission-card vision-card">
            <span>01 / OUR VISION</span>

            <h3>A world connected through purpose.</h3>

            <p>
              A world united through shared aspirations, human oneness,
              and technology-enabled compassion.
            </p>
          </Reveal>

          <Reveal className="mission-card">
            <span>02 / OUR MISSION</span>

            <h3>Bringing people closer to possibility.</h3>

            <p>
              To connect people, inspire giving, promote health and
              growth, and build trusted communities that create
              meaningful social impact together.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TECHNOLOGY WITH HUMAN PURPOSE */}
      <section className="vision-section">
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85"
          alt="People sharing ideas and working together"
          loading="lazy"
        />

        <div className="vision-overlay" />

        <Reveal className="vision-copy">
          <p className="eyebrow light-eyebrow">
            05 / TECHNOLOGY WITH A HUMAN PURPOSE
          </p>

          <h2>
            Technology can connect the world.
            <br />
            <em>Let's bring people closer.</em>
          </h2>

          <p>
            Technology has transformed how we communicate, learn, work
            and live. But its greatest potential may lie in what it can
            do for humanity.
          </p>

          <p>
            At SAGOH, we believe technology should serve a purpose beyond
            convenience. It should help people discover opportunities
            to contribute, connect with those who need support and
            participate in something bigger than themselves.
          </p>

          <p className="technology-quote">
            The best technology doesn't just make life easier.
            It makes life better.
          </p>

          <a href="#impact" className="light-link">
            THE IMPACT WE ENVISION <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* IMPACT */}
      <section className="impact-section section-space" id="impact">
        <Reveal className="impact-intro">
          <p className="eyebrow">06 / THE IMPACT WE WANT TO CREATE</p>

          <h2>
            Imagine what
            <br />
            <em>we could achieve.</em>
          </h2>

          <p>
            We aspire to create a community where every contribution
            has a story, every connection has a possibility and every
            action can create a ripple effect.
          </p>
        </Reveal>

        <div className="impact-items">
          {impactItems.map((item, index) => (
            <Reveal className="impact-item" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item}</h3>
              <ArrowUpRight size={18} />
            </Reveal>
          ))}

          <p className="impact-disclaimer">
            These are the possibilities we aspire to create as the
            SAGOH community grows.
          </p>
        </div>
      </section>

      {/* GET INVOLVED */}
      <section className="invitation-section" id="get-involved">
        <img
          src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=2200&q=85"
          alt="People connecting and sharing a moment"
          loading="lazy"
        />

        <div className="invitation-overlay" />

        <Reveal className="invitation-copy">
          <p className="eyebrow light-eyebrow">
            07 / BE PART OF THE JOURNEY
          </p>

          <h2>
            You don't have to
            <br />
            change the world
            <br />
            <em>overnight.</em>
          </h2>

          <p className="invitation-description">
            Just start by changing one life. You don't need to be
            wealthy to give, an expert to teach or have everything
            figured out to help.
          </p>

          <button className="outline-link" onClick={scrollToForm}>
            JOIN SAGOH <ArrowUpRight size={17} />
          </button>
        </Reveal>
      </section>

      {/* CONTACT INTRO */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <motion.div
            className="contact-copy"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">
              08 / LET'S CONNECT
            </span>

            <h2>
              Every meaningful
              <br />
              journey begins
              <br />
              <em>with a hello.</em>
            </h2>

            <p>
              Have an idea? Want to contribute? Interested in
              volunteering or collaborating with us? We'd love
              to hear from you.
            </p>

            <button
              className="contact-open-button"
              onClick={scrollToForm}
            >
              Start a conversation <ArrowUpRight size={17} />
            </button>
          </motion.div>

          <motion.div
            className="contact-image"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85"
              alt="People connecting and sharing a meaningful moment"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85";
              }}
            />

            <span className="image-caption">
              Better things begin together.
            </span>
          </motion.div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-page" id="contact-form-page">
        <Reveal className="form-heading">
          <span className="eyebrow">SAGOH / CONNECT WITH US</span>

          <h2>
            Let's make a <em>difference.</em>
          </h2>

          <p>
            Tell us a little about yourself and how you'd like to be
            part of something meaningful.
          </p>
        </Reveal>

        <form
          className="sagoh-contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            alert(
              "Thank you for your interest in SAGOH. Our contact form will be connected soon."
            );
            event.currentTarget.reset();
          }}
        >
          <div className="form-row">
            <label>
              YOUR NAME
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              EMAIL ADDRESS
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </label>
          </div>

          <label>
            HOW WOULD YOU LIKE TO CONNECT?
            <select name="interest" defaultValue="" required>
              <option value="" disabled>
                Select your interest
              </option>
              <option value="Give">Give</option>
              <option value="Teach">Teach</option>
              <option value="Support">Support</option>
              <option value="Connect">Connect</option>
              <option value="Volunteering">Volunteering</option>
              <option value="Partnership">Partnership</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            YOUR MESSAGE
            <textarea
              name="message"
              rows="5"
              placeholder="Tell us what you have in mind..."
              required
            />
          </label>

          <button type="submit" className="form-submit">
            Send your message <ArrowUpRight size={17} />
          </button>

          <p className="form-note">
            Every message is a chance to create a positive change.
          </p>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              SAGOH<span>.</span>
            </a>

            <p>A little good. A lasting impact.</p>
          </div>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#mission">Our Mission</a>
            <a href="#get-involved">Get Involved</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#home" className="back-top">
            BACK TO TOP <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SAGOH. ALL RIGHTS RESERVED.</span>
          <span>TECHNOLOGY FOR GOOD. HUMANITY AT HEART.</span>
          <span>MADE WITH PURPOSE.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
