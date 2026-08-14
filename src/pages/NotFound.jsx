import Button from "../components/Button";
import { useSeo } from "../hooks/useSeo";

export default function NotFound() {
  useSeo({ title: "Page Not Found" });

  return (
    <section className="section" style={{ textAlign: "center", minHeight: "50vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.5rem" }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 style={{ marginTop: "0.5rem" }}>Page not found</h1>
        <p style={{ color: "var(--color-charcoal-soft)", fontSize: "var(--fs-body-lg)", margin: "1rem 0 2rem" }}>
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}
