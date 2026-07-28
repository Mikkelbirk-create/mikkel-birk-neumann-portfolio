import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>This path needs a redesign.</h1>
      <a className="button button--dark" href="/"><ArrowLeft size={18} /> Back to the portfolio</a>
    </main>
  );
}
