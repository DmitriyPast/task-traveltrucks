import Link from "next/link";
import css from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={css.hero} id="hero">
      <div className="container">
        <h1 className={css.heading}>Campers of your dreams</h1>
        <p className={css.hero_text}>
          You can find everything you want in our catalog
        </p>
        {/* <button>View Now</button> */}
        <Link href="/catalog" className={`button ${css.cta_btn}`}>
          View Now
        </Link>
      </div>
    </section>
  );
}
