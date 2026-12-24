import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";

/** Closes the page on the same wall the home page opens with. */
const ContactBand = () => (
  <section className="no-print dark wall mt-24 py-16 text-ink lg:mt-32 lg:py-24">
    <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
      <div>
        <h2 className="t-page">Get in touch</h2>
        <p className="mt-5 max-w-[46ch] text-[clamp(1.125rem,1.4vw,1.25rem)] leading-normal">{personalInfo.availability}</p>
        <p className="mt-3 text-[clamp(1.125rem,1.4vw,1.25rem)]">
          <a href={`mailto:${personalInfo.email}`} className="link break-all font-semibold">
            {personalInfo.email}
          </a>
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/contact">Send a message</Link>
        </Button>
        <Button asChild variant="quiet">
          <Link to="/resume">Resume</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default ContactBand;
