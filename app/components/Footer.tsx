export default function Footer() {
  return (
    <footer className="q-foot" id="contact">
      <div className="q-foot-top">
        <div className="q-foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/white-hd.png" alt="Quello" className="q-foot-logo" />
          <p className="q-foot-tag">Faster ideation, faster execution, faster results.</p>
          <div className="q-foot-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="q-foot-col">
          <h4>Services</h4>
          <a href="#services">Strategy</a>
          <a href="#services">Branding</a>
          <a href="#services">Creative</a>
          <a href="#services">Digital Marketing</a>
          <a href="#services">Website &amp; App Dev</a>
        </div>

        <div className="q-foot-col">
          <h4>Company</h4>
          <a href="#about">About</a>
          <a href="#work">Case Studies</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="q-foot-col">
          <h4>Get in touch</h4>
          <p className="q-foot-line">Quello Marketing Solutions,<br />28th Road, Bandra West,<br />Mumbai&nbsp;&ndash;&nbsp;400050</p>
          <a href="mailto:Lovleen@quello.co" className="q-foot-mail">Lovleen@quello.co</a>
          <p className="q-foot-line">Mon &ndash; Fri&nbsp;&middot;&nbsp;9 AM &ndash; 6 PM</p>
        </div>
      </div>

      <div className="q-foot-bottom">
        <span>&copy; {new Date().getFullYear()} Quello Marketing Solutions. All rights reserved.</span>
        <span className="q-foot-made">Bandra West, Mumbai</span>
      </div>
    </footer>
  );
}
