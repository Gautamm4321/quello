import Chars from "./Chars";
import Arrow from "./Arrow";

/** CTA: photo + deep card joined by a strip of tape that peels on as it enters. */
export default function MakeItStick() {
  return (
    <section className="stc st-paper" id="contact" data-tone="light">
      <span className="stc-brow st-paper" aria-hidden="true" />
      <div className="stc-row" data-reveal="wait">
        <figure className="stc-shot">
          <img src="/assets/journey/connect.webp" alt="A conversation over coffee at Quello" loading="lazy" />
        </figure>
        <div className="stc-card">
          <Chars as="h2" className="stc-h2" text={"LET'S GET\nSTARTED!"} />
          <p className="stc-sub">Ready to take your brand to the next level? Tell us your marketing objectives and let&apos;s build it together.</p>
          <div className="stc-actions">
            <a className="st-btn st-btn--orange stc-btn" href="mailto:Lovleen@quello.co">Lovleen@quello.co <i><Arrow dir="up-right" /></i></a>
            <span className="stc-addr">28th Road, Bandra West, Mumbai 400050</span>
          </div>
        </div>
      </div>
    </section>
  );
}
