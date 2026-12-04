import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page page--narrow">
      <h1 className="page__title">Page not found</h1>
      <p className="lede">That address doesn't exist. <Link to="/">Go to the weather dashboard.</Link></p>
    </section>
  );
}
