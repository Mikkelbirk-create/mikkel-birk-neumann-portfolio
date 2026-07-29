import { Highlighter } from "./Highlighter";
import { Reveal } from "./Reveal";
import { publicAsset } from "../data/portfolio";

export function About() {
  return (
    <section id="about" className="about section-pad" aria-labelledby="about-title">
      <div className="page-shell about-grid">
        <Reveal>
          <p className="section-index">03 / About</p>
          <h2 id="about-title">Part engineer. Part designer. <span className="about-outline">Always curious.</span></h2>
        </Reveal>
        <Reveal className="about-copy">
          <p className="about-lead">
            I came to design through the physical world. Before DTU, I trained and worked as an electrician—learning to trace systems, find faults and make things work under real constraints.
          </p>
          <p>
            Design &amp; Innovation gave that practical foundation a systems perspective. With a focus on complex technical systems, I learned to frame open problems, develop requirements and architectures, integrate stakeholder and technical needs, and carry concepts through prototyping, verification and validation.
          </p>
          <p>
            I am most at home moving between the whole and the detail—from strategy and system structure to CAD, electronics, prototypes and tests. Software is part of that toolkit, but the real capability is choosing and connecting the right methods to move a multidisciplinary project forward.
          </p>
          <p>
            I care about <Highlighter tone="blue">solving the right problem</Highlighter>, whether a concept can be made, and whether the reasoning behind it survives contact with reality.
          </p>
        </Reveal>
        <Reveal className="personal-section">
          <div className="personal-note">
            <span className="note-tape" aria-hidden="true" />
            <p className="mini-label">Away from the workbench</p>
            <div className="personal-note__copy">
              <p>
                In my free time, I run and cycle—just like everyone else in Copenhagen—but I prefer to think of myself as an early adopter. This is, of course, a complete lie.
              </p>
              <p>
                When I’m not moving around the city in suspiciously practical clothing, I’m usually deep into some overly specific hobby. I’m a huge nerd and have been known to spend far too much time 3D printing my own lampshades, adjusting tiny details no one else will ever notice, and convincing myself that the next prototype will definitely be the final one.
              </p>
              <p>
                I also love travelling, diving, hiking and exploring unfamiliar places. Partly for the new perspectives, partly for the adventure, and partly because getting slightly lost somewhere beautiful is a very effective way to forget about unfinished projects waiting at home.
              </p>
            </div>
          </div>

          <div className="personal-lamp-gallery">
            <figure className="personal-photo personal-photo--lamp">
              <img src={publicAsset("/about/lamp.webp")} alt="A glowing 3D-printed lampshade casting a patterned light across a table" loading="lazy" />
              <figcaption>One lampshade. Several “final” prototypes.</figcaption>
            </figure>
            <figure className="personal-photo personal-photo--lamp-detail">
              <img src={publicAsset("/about/lamp-detail.webp")} alt="Macro view of the interlocking structure of the 3D-printed lampshade" loading="lazy" />
              <figcaption>The detail no one asked for. I printed it anyway.</figcaption>
            </figure>
          </div>

          <figure className="personal-photo personal-photo--dive">
            <img src={publicAsset("/about/diving.webp")} alt="Mikkel scuba diving beside a large Napoleon wrasse" loading="lazy" />
            <figcaption>Making friends with the locals. Personal space was not discussed.</figcaption>
          </figure>

          <figure className="personal-photo personal-photo--camera">
            <img src={publicAsset("/about/camera.webp")} alt="Mikkel taking a photograph from a boat in Venice" loading="lazy" />
            <figcaption>Documenting Venice. Very seriously. The wine is unrelated.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
