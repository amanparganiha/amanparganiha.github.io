import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";

/** Closes the page on the same wall the home page opens with. */
const ContactBand = () => (
  <section className="no-print dark wall mt-24 py-20 text-ink lg:mt-32 lg:py-28">
    <div className="wrap grid items-end gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h2 className="t-page max-w-[13ch]">Have a system that needs to ship?</h2>
        <p className="mt-7 max-w-[52ch] text-[clamp(1.15rem,1.5vw,1.35rem)] leading-normal">
          {personalInfo.availability}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/contact">Get in touch</Link>
        </Button>
        <Button asChild variant="quiet">
          <Link to="/resume">Resume</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default ContactBand;
