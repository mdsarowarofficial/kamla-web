import Link from "next/link";
import { T } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="page">
      <div className="wrap narrow center">
        <h1><T en="This page could not be found" bn="এই পেজটি পাওয়া যায়নি" /></h1>
        <p className="lead"><T en="The link may be wrong, or the page has moved." bn="লিংকটি ভুল হতে পারে, অথবা পেজটি সরানো হয়েছে।" /></p>
        <p><Link href="/" className="btn btn--accent"><T en="Go to home" bn="হোমে যান" /></Link></p>
      </div>
    </section>
  );
}
