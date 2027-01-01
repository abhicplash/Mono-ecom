
import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <span className="section-label">THE STORY OF MONO</span>

        <h1>
          Less, but <em>better.</em>
        </h1>

        <p>
          We believe the things we surround ourselves with
          should have meaning, purpose, and a place in our lives.
        </p>

        <span className="about-scroll">DISCOVER OUR STORY ↓</span>
      </section>

      {/* BRAND STORY */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000"
            alt="Minimalist interior with carefully curated objects"
          />
        </div>

        <div className="about-story-content">
          <span className="section-label">01 — OUR PHILOSOPHY</span>

          <h2>
            A thoughtful approach to <em>everyday living.</em>
          </h2>

          <p>
            MONO was created around a simple idea:
            everyday objects deserve a little more thought.
          </p>

          <p>
            From personal essentials to pieces for your home,
            we bring together a curated collection designed
            to make everyday choices feel more intentional.
          </p>

          <Link to="/products" className="about-link">
            EXPLORE THE COLLECTION ↗
          </Link>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="about-values">
        <div className="about-values-heading">
          <span className="section-label">02 — WHAT WE BELIEVE</span>

          <h2>
            The MONO <em>principles.</em>
          </h2>
        </div>

        <div className="values-grid">
          <article className="value-card">
            <span>01</span>
            <h3>Thoughtful Selection</h3>
            <p>
              Every collection is guided by the belief
              that good choices begin with careful selection.
            </p>
          </article>

          <article className="value-card">
            <span>02</span>
            <h3>Timeless Simplicity</h3>
            <p>
              We appreciate understated design and
              products that fit naturally into everyday life.
            </p>
          </article>

          <article className="value-card">
            <span>03</span>
            <h3>Everyday Purpose</h3>
            <p>
              Useful, meaningful and considered.
              We believe ordinary moments deserve better.
            </p>
          </article>
        </div>
      </section>

      {/* EDITORIAL SECTION */}
      <section className="about-editorial">
        <div className="editorial-content">
          <span className="section-label">03 — OUR PROMISE</span>

          <h2>
            It's not about having more.
            <br />
            It's about choosing <em>better.</em>
          </h2>

          <p>
            A collection made for the way you live,
            the things you value, and the moments that matter.
          </p>

          <Link to="/products" className="about-cta">
            FIND YOUR SOMETHING ↗
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;
