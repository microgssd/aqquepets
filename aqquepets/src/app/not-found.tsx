import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <section className="page-hero" style={{ minHeight: "50vh" }}>
        <div className="container">
          <h1>This pup wandered off</h1>
          <p>We couldn't find that page.</p>
          <p style={{ marginTop: 24 }}><Link href="/" className="btn btn-primary">Back home</Link></p>
        </div>
      </section>
      <Footer />
    </>
  );
}
