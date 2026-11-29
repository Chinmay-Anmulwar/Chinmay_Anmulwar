import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container error-page">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>A little off circuit.</h1>
      <p>This page doesn’t exist. Let’s get back to the work.</p>
      <Link className="button button-primary" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
