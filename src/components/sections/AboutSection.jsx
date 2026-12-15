import { FiArrowUpRight } from 'react-icons/fi';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-top reveal">
        <p className="eyebrow"><span /> A NOTE FROM OUR FOUNDER</p>
        <span className="about-script">A little joy, every day.</span>
      </div>
      <div className="about-story reveal">
        <div className="about-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=1100&q=88"
            alt="A joyful summer afternoon with a scoop of ice cream"
            loading="lazy"
          />
          <span className="about-image-note">A LITTLE JOY<br />GOES A LONG WAY</span>
        </div>
        <div className="about-quote">
          <span className="quote-mark">“</span>
          <blockquote>We believe the best things in life are the ones you slow down for.</blockquote>
          <p>
            It started with a tiny kitchen, an old ice cream maker, and a big idea: make the kind of ice cream that makes an ordinary Tuesday feel like summer.
          </p>
          <div className="founder-signature">
            <span>With love,</span>
            <strong>Jamie &amp; Alex</strong>
            <small>FOUNDERS OF MELT</small>
          </div>
        </div>
      </div>
      <div className="about-bottom">
        <span>GOOD ICE CREAM. GOOD PEOPLE. GOOD DAYS.</span>
        <a href="#contact">More about us <FiArrowUpRight /></a>
      </div>
    </section>
  );
}
