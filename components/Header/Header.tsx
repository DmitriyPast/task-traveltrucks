"use client";

import Link from "next/link";
import css from "./Header.module.css";
import Image from "next/image";

export default function Header() {
  return (
    <>
      <header className={css.header}>
        <div className={`container ${css.container}`}>
          <div className={css.logoIcon}>
            <Link href="/">
              <Image
                src="/traveltrucks_logo.svg"
                alt="TravelTrucks logo"
                width={136}
                height={16}
                priority
                className={css.headerLogo}
              />
            </Link>
          </div>
          <nav className={css.headerNav}>
            {/* <div> */}
            <Link className={css.navLink} href="/">
              Home
            </Link>
            <Link className={css.navLink} href="/catalog">
              Catalog
            </Link>
            {/* </div> */}
          </nav>
        </div>
      </header>
    </>
  );
}
