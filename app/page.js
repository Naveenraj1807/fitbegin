"use client";
import { useState } from "react";

const links = [["Home", "#home"], ["About", "#about"], ["Services", "#services"], ["Trainers", "#trainers"], ["Blog", "#blog"]];

const facilities = [
  ["🏋️", "Modern Equipment", "Well-maintained machines and free weights for every level."],
  ["🧘", "Yoga Studio", "A calm, bright room for yoga and stretching classes."],
  ["🥗", "Nutrition Plans", "Simple meal guidance matched to your goal."],
  ["🏃", "Cardio Zone", "Treadmills, bikes and rowers with room to move."],
  ["🚿", "Locker & Showers", "Clean changing rooms with secure lockers."],
  ["👥", "Group Classes", "Energetic classes led by certified coaches."],
];

const services = [
  ["Personal Training", "green", "🏋️"],
  ["Cardio Fitness", "blue", "⌚"],
  ["Group Training", "purple", "🤸"],
  ["Yoga & Stretching", "pink", "🧘"],
];

const trainers = [
  ["Jake Miller", "Strength Coach"],
  ["Sara Collins", "Yoga Instructor"],
  ["Ryan Cooper", "Cardio Specialist"],
  ["Mike Daniels", "Fitness Trainer"],
];

const reviews = [
  ["pink", "Emily Carter", "Member", "The trainers are friendly and the plans are easy to follow. I feel stronger every month."],
  ["peach", "Daniel Brooks", "Member", "Clean gym, great equipment and no waiting around. Best decision I made this year."],
  ["mint", "Marcus Lee", "Member", "I started as a beginner and the coaches kept me motivated through every step."],
];

const posts = [
  ["Ready, Set, Go! How to start running to stay fit", "mint"],
  ["Overcoming laziness in sports", "sky"],
];

function Ph({ emoji, className = "", label }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={label}>
      <span aria-hidden="true">{emoji}</span>
    </div>
  );
}

function Head({ title, text }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (email.includes("@")) setSent(true);
  };

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#home" className="logo">FITBEGIN</a>
          <nav className={open ? "links open" : "links"} aria-label="Main">
            {links.map(([t, h]) => (
              <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>
            ))}
            <a href="#contact" className="btn dark sm" onClick={() => setOpen(false)}>Join Now</a>
          </nav>
          <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="wrap hero-in">
            <div>
              <h1>Once you start <br />Never Stop</h1>
              <p>Join a club built for beginners and regulars alike. Train with expert coaches, use modern equipment and reach your goals at your own pace.</p>
              <div className="row">
                <a href="#contact" className="btn primary">Get Started</a>
                <a href="#services" className="btn ghost">Our Services</a>
              </div>
              <div className="stats">
                <div><b>500+</b><span>Active members</span></div>
                <div><b>50+</b><span>Expert trainers</span></div>
              </div>
            </div>
            <div className="hero-img">
              <Ph emoji="🏃‍♀️" className="arch" label="Woman jumping during a workout" />
              <div className="badge float">⭐ <div><b>4.9 rating</b><small>2k+ reviews</small></div></div>
            </div>
          </div>
        </section>

        <section className="sec wrap" id="facilities">
          <Head title="Top Facilities" text="Everything you need under one roof to train, recover and stay consistent." />
          <div className="grid3">
            {facilities.map(([i, t, d]) => (
              <article className="card white" key={t}>
                <span className="ico">{i}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" id="about">
          <div className="believe">
            <div>
              <span className="tag">About us</span>
              <h2>We believe in doing the right thing</h2>
              <p>Our approach is simple: honest coaching, safe training and steady progress. Every member gets a plan that fits their body and schedule.</p>
              <div className="mini">
                <div className="card white"><span className="ico g">💪</span><b>Strength</b><small>Build muscle safely</small></div>
                <div className="card white"><span className="ico b">❤️</span><b>Cardio</b><small>Boost your stamina</small></div>
              </div>
              <a href="#services" className="btn ghost">Learn More</a>
            </div>
            <Ph emoji="🏋️" className="tall dark" label="People training in the gym" />
          </div>
        </section>

        <section className="sec wrap" id="services">
          <Head title="Services" text="Choose the training style that suits your goals." />
          <div className="grid4">
            {services.map(([t, c, e]) => (
              <a href="#contact" className={`svc ${c}`} key={t}>
                <Ph emoji={e} className="round" label={t} />
                <span className="svc-t">{t}<i aria-hidden="true">↗</i></span>
              </a>
            ))}
          </div>
        </section>

        <section className="wrap">
          <div className="cta">
            <div>
              <span className="tag light">Join the club</span>
              <h2>Build your best body at our <em>fitness club</em></h2>
              <p>Flexible memberships, expert guidance and a friendly community to keep you going.</p>
              <a href="#contact" className="btn ghost light">Read More</a>
            </div>
            <div className="cta-img">
              <Ph emoji="🤼" className="dark" label="Group training" />
              <Ph emoji="🏃" className="dark" label="Cardio training" />
              <Ph emoji="🚴" className="dark wide" label="Cycling class" />
              <div className="badge cta-b"><b>24/7</b><small>Open access</small></div>
            </div>
          </div>
        </section>

        <section className="sec wrap" id="trainers">
          <Head title="Our Trainers" text="Certified coaches who care about your progress." />
          <div className="grid4 tr">
            {trainers.map(([n, r], i) => (
              <div className="trainer" key={n}>
                <Ph emoji={i % 2 ? "🧍‍♀️" : "🧍‍♂️"} className="arch light" label={n} />
                <div className="name"><b>{n}</b><small>{r}</small></div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec wrap">
          <Head title="Testimonials" text="What our members say about training with us." />
          <div className="grid3">
            {reviews.map(([c, n, r, t]) => (
              <article className={`card ${c}`} key={n}>
                <div className="who"><Ph emoji="🙂" className="av" label={n} /><div><b>{n}</b><small>{r}</small></div></div>
                <p>{t}</p>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec wrap" id="blog">
          <div className="blog-head"><h2>Blog</h2><a href="#blog" className="btn ghost sm">View All</a></div>
          <div className="blog">
            <article className="feat">
              <Ph emoji="🧘‍♀️" className="wide2" label="Woman stretching at home" />
              <small>Fitness • 5 min read</small>
              <h3>Best full-body home gym machines</h3>
            </article>
            {posts.map(([t, c]) => (
              <article className={`card ${c}`} key={t}><h3>{t}</h3><p>Simple, practical tips you can use from your very next workout.</p><a href="#blog" className="more">Read more</a></article>
            ))}
            <article className="card lilac tags">
              <h3>Popular topics</h3>
              <div className="chips">{["Strength", "Cardio", "Yoga", "Nutrition", "Running", "Recovery"].map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          </div>
        </section>
      </main>

      <footer className="foot" id="contact">
        <div className="wrap fgrid">
          <div>
            <a href="#home" className="logo light">FITBEGIN</a>
            <p>Train smart, stay consistent and enjoy the journey.</p>
            <div className="soc" aria-label="Social links">{["f", "in", "x"].map((s) => <a key={s} href="#contact" aria-label={s}>{s}</a>)}</div>
          </div>
          <div><h4>Quick Links</h4>{links.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div>
          <div><h4>Support</h4><a href="#contact">Help Center</a><a href="#contact">Terms</a><a href="#contact">Privacy</a></div>
          <form onSubmit={subscribe}>
            <h4>Newsletter</h4>
            {sent ? <p className="ok">Thanks! You are subscribed.</p> : (
              <>
                <label htmlFor="em" className="sr">Email</label>
                <input id="em" type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="btn primary" type="submit">Subscribe</button>
              </>
            )}
          </form>
        </div>
        <div className="wrap copy">© 2026 FITBEGIN. All rights reserved.</div>
      </footer>
    </>
  );
}
