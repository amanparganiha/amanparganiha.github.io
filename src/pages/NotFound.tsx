import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";

const NotFound = () => (
  <div className="wrap py-20 lg:py-32">
    <Seo title="Page not found" description="This page doesn't exist or has moved." />
    <h1 className="t-page max-w-[14ch]">Page not found</h1>
    <p className="t-lede mt-6 max-w-[44ch]">
      Nothing lives at this address. It may have moved, or the link may have a typo.
    </p>
    <div className="mt-9 flex flex-wrap gap-3">
      <Button asChild>
        <Link to="/">Go to the home page</Link>
      </Button>
      <Button asChild variant="quiet">
        <Link to="/projects">See the projects</Link>
      </Button>
    </div>
  </div>
);

export default NotFound;
