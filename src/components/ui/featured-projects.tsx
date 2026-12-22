"use client";

import { MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Box,
  Gamepad2,
  LucideIcon,
  Monitor,
  ShoppingBag,
  Smartphone,
  Users,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { Fragment, useState } from "react";
import { WordsPullUp } from "@/components/ui/words-pull-up";
import circleMap from "@/images/circle-map.webp";
import eshtryCart from "@/images/eshtry-cart.webp";
import eshtryHome from "@/images/eshtry-home.webp";
import eshtryProduct from "@/images/eshtry-product.webp";
import gravityCan from "@/images/gravity-can.webp";
import morningWaveChild from "@/images/morning-wave-child.webp";
import morningWaveParent from "@/images/morning-wave-parent.webp";
import roqaDock from "@/images/roqa-dock.webp";
import roqaNotch from "@/images/roqa-notch.webp";
import worldOfConflictHome from "@/images/world-of-conflict-home.webp";
import worldOfConflictPlay from "@/images/world-of-conflict-play.webp";

const GITHUB = "https://github.com/AhmedGamalFarouk";
const external = { target: "_blank", rel: "noopener noreferrer" };

const filters = ["All", "Mobile", "Web"] as const;
type Filter = (typeof filters)[number];

const moreProjects: {
  name: string;
  about: string;
  tech: string[];
  category: Filter;
  repo: string;
  live?: string;
}[] = [
  {
    name: "Hush",
    about: "End-to-end encrypted chat with anonymous sessions: join with a shared key, no account needed.",
    tech: ["Flutter", "Supabase", "Libsodium"],
    category: "Mobile",
    repo: "hush",
  },
  {
    name: "Employee Dashboard",
    about: "ERP-style admin screens for orders and warehouses, on a reusable component kit.",
    tech: ["Angular 21", "TypeScript", "SCSS"],
    category: "Web",
    repo: "employee-dashboard",
  },
  {
    name: "Orderly",
    about: "Group food orders with live totals and automatic bill splitting. A team project.",
    tech: ["React 19", "Firebase", "Redux Toolkit"],
    category: "Web",
    repo: "orderly",
    live: "https://orderly-eosin.vercel.app",
  },
  {
    name: "Project ECHO",
    about: "One question a day for everyone. Public answers disappear after 24 hours.",
    tech: ["Next.js", "Convex", "Mapbox"],
    category: "Web",
    repo: "project-echo",
  },
  {
    name: "Sarh",
    about: "A luxury property app in Arabic and English, showing how the sun lights each home.",
    tech: ["Flutter", "Dart"],
    category: "Mobile",
    repo: "sarh",
  },
  {
    name: "Cinema Flux",
    about: "Movie discovery on the TMDb API, with saved favourites.",
    tech: ["React", "Redux Toolkit", "Vite"],
    category: "Web",
    repo: "cinema-flux",
    live: "https://ahmedgamalfarouk.github.io/cinema-flux/",
  },
  {
    name: "onMyWay",
    about: "A ride-hailing site where scrolling drives the car and the arrival time counts down.",
    tech: ["React", "Vite", "GSAP"],
    category: "Web",
    repo: "onMyWay",
  },
  {
    name: "Game Studio",
    about: "A game catalogue with categories, detail pages and a wishlist.",
    tech: ["Next.js", "Tailwind CSS"],
    category: "Web",
    repo: "game-studio",
  },
];

interface PanelProps {
  /** The name, broken into lines the way the hero breaks "Ahmed / Gamal". */
  lines: string[];
  icon: LucideIcon;
  kind: string;
  summary: string;
  detail: string;
  tech: string[];
  note?: React.ReactNode;
  /** The first link is the main one. */
  links: [label: string, href: string][];
  background: string;
  ink: string;
  children: React.ReactNode;
}

/** A project framed like the hero: rounded card, film grain, oversized name. */
function Panel({ lines, icon: Icon, kind, summary, detail, tech, note, links, background, ink, children }: PanelProps) {
  const [[mainLabel, mainHref], ...otherLinks] = links;
  return (
    <article
      className="project-panel relative flex flex-col overflow-clip rounded-2xl md:rounded-[2rem] lg:block"
      style={{ background, color: ink }}
    >
      <div className="relative z-10 px-4 pt-8 sm:px-6 sm:pt-12 md:px-10 lg:flex lg:h-full lg:w-[47%] lg:flex-col lg:justify-end lg:pt-20 lg:pr-10 lg:pb-10">
        <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase sm:text-xs sm:tracking-widest md:text-sm">
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
          {kind}
        </p>
        <h3
          aria-label={lines.join(" ")}
          className="text-[15vw] leading-[0.88] font-medium tracking-[-0.06em] lg:text-[min(8vw,13dvh)]"
        >
          {lines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              <WordsPullUp text={line} />
            </Fragment>
          ))}
        </h3>
        <p className="mt-5 max-w-[34ch] text-lg leading-snug font-medium tracking-tight text-balance sm:text-xl xl:text-2xl">
          {summary}
        </p>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-pretty sm:text-base">{detail}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <li key={t} className="rounded bg-current/10 px-2 py-0.5 font-mono text-xs">
              <span style={{ color: ink }}>{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href={mainHref}
            {...external}
            className="group inline-flex items-center gap-2 rounded-full py-1 pr-1 pl-4 text-sm font-semibold shadow-lg transition-all hover:gap-3 active:scale-95"
            style={{ background: ink, color: background }}
          >
            {mainLabel}
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full transition-transform group-hover:scale-110"
              style={{ background, color: ink }}
            >
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </a>
          {otherLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              {...external}
              className="inline-flex h-11 items-center rounded-full border border-current/30 px-5 text-sm font-medium transition-colors hover:bg-current/10 active:scale-95"
            >
              {label}
            </a>
          ))}
        </div>
        {note && <p className="mt-4 max-w-[58ch] text-xs leading-relaxed">{note}</p>}
      </div>
      {children}
      <div className="noise-overlay opacity-[0.75] mix-blend-overlay" />
    </article>
  );
}

function Phone({ src, alt, className = "" }: { src: StaticImageData; alt: string; className?: string }) {
  return (
    <div className={`rise overflow-hidden rounded-[14%/6.6%] shadow-2xl ${className}`}>
      <Image src={src} alt={alt} sizes="(min-width: 64rem) 22vw, 45vw" />
    </div>
  );
}

const media = "relative mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[53%]";

export function FeaturedProjects() {
  const [filter, setFilter] = useState<Filter>("All");
  const shows = (...categories: Filter[]) => filter === "All" || categories.includes(filter);

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="pt-16 sm:pt-24">
        <div className="mb-4 flex flex-col items-start justify-between gap-4 px-6 sm:mb-6 sm:gap-6 sm:px-10 md:flex-row md:items-end md:px-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Selected Works
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#E1E0CC]">
              Featured Projects
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md">
            {filters.map((name) => (
              <button
                key={name}
                onClick={() => setFilter(name)}
                aria-pressed={filter === name}
                className={`rounded-full px-3.5 py-1 sm:px-5 sm:py-1.5 text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                  filter === name ? "bg-[#E1E0CC] text-black shadow-lg" : "text-white/70 hover:text-white"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 p-2 sm:gap-4 sm:p-4 md:gap-6 md:p-6">
          {shows() && (
            <Panel
              lines={["ROQA"]}
              icon={Monitor}
              kind="Windows desktop app"
              summary="A dock and a notch for Windows, written in Rust"
              detail="Weather, prayer times, timers, media controls and a file shelf wait at the edges of the screen and stay quiet until you need them. There is no web view: every pixel is drawn natively, and more than 1,200 tests keep it steady."
              tech={["Rust", "Win32", "Direct2D"]}
              links={[["View the code", `${GITHUB}/ROQA`]]}
              background="#ffb451"
              ink="#17130b"
            >
              <Image
                src={roqaNotch}
                alt="ROQA's notch open on prayer times, counting down to iftar"
                sizes="(min-width: 64rem) 36vw, 90vw"
                className="soft-edges mx-auto w-[90%] max-lg:order-first lg:absolute lg:top-0 lg:right-[1%] lg:w-[min(35%,50%-12.5rem)]"
              />
              <div className={`${media} max-lg:pb-8`}>
                <Image
                  src={roqaDock}
                  alt="ROQA's dock with a weather card for Cairo, 29 degrees and clear"
                  sizes="(min-width: 64rem) 90vw, 170vw"
                  className="w-[185%] max-w-none lg:absolute lg:bottom-32 lg:left-0 lg:w-[165%]"
                />
              </div>
            </Panel>
          )}

          {shows("Mobile") && (
            <Panel
              lines={["Morning", "Wave"]}
              icon={Smartphone}
              kind="Mobile app"
              summary="A daily good morning between parents who live alone and their grown children"
              detail="Your parent taps the sun, and you know they are up. If a morning goes by quietly, the family is told. Behind that one button: Postgres with row-level security, scheduled alert jobs, an edge function for push and email, and database tests on every change."
              tech={["Flutter", "Supabase", "Deno", "Firebase"]}
              links={[["View the code", `${GITHUB}/Morning-Wave`]]}
              background="#f9ddb4"
              ink="#3a281d"
            >
              <div className={`${media} flex items-center justify-center gap-[7%] px-4 pb-10 lg:pb-0`}>
                <Phone
                  src={morningWaveParent}
                  alt="The parent's screen: a large sun that reads Hello sent, and a note from Sara"
                  className="w-[44%] lg:w-[min(38%,40dvh)]"
                />
                <Phone
                  src={morningWaveChild}
                  alt="The child's screen: Mom said good morning, today at 8:14"
                  className="mt-[12%] w-[44%] lg:w-[min(38%,40dvh)]"
                />
              </div>
            </Panel>
          )}

          {shows("Mobile") && (
            <Panel
              lines={["World Of", "Conflict"]}
              icon={Gamepad2}
              kind="Android game"
              summary="An offline strategy game, played on maps of the real world"
              detail="I took OpenFront, an open-source multiplayer browser game, and rebuilt it as a solo phone game: bots in place of servers, a touch interface, saves that survive interruptions, an Arabic translation, and releases built by CI."
              tech={["TypeScript", "WebGL2", "Capacitor"]}
              links={[
                ["Download for Android", `${GITHUB}/World-Of-Conflict/releases/latest`],
                ["View the code", `${GITHUB}/World-Of-Conflict`],
              ]}
              note={
                <>
                  Based on{" "}
                  <a href="https://github.com/openfrontio/OpenFrontIO" {...external} className="underline underline-offset-4">
                    OpenFront
                  </a>
                  . Code under AGPL-3.0. Game art © OpenFront and contributors, CC BY-SA 4.0.
                </>
              }
              background="#17456c"
              ink="#fdf3dc"
            >
              <div className={`${media} flex flex-col justify-center gap-6 pb-10 pl-4 lg:pb-0 lg:pl-0`}>
                <Image
                  src={worldOfConflictPlay}
                  alt="A match in progress: the player's orange territory with the build and attack menu open"
                  sizes="(min-width: 64rem) 60vw, 95vw"
                  className="rise w-[112%] max-w-none rounded-2xl shadow-2xl"
                />
                <Image
                  src={worldOfConflictHome}
                  alt="The title screen, with Play, Quick game and Tutorial buttons"
                  sizes="(min-width: 64rem) 28vw, 60vw"
                  className="rise w-[58%] rounded-2xl shadow-2xl [--rise:10rem] lg:-mt-[11%] lg:ml-[42%] lg:w-[45%]"
                />
              </div>
            </Panel>
          )}

          {shows("Mobile", "Web") && (
            <Panel
              lines={["Circle"]}
              icon={Users}
              kind="Web and mobile app"
              summary="Plans for groups of friends, on the web and on your phone"
              detail="Find circles near you on a map, vote on what to do, chat in real time and keep every event on one calendar, in English or Arabic with full right-to-left layout. A team project: I made most of the commits on the mobile app and contributed to the web portal."
              tech={["React 19", "React Native", "Firebase"]}
              links={[
                ["Open Circle", "https://circle-seven-tau.vercel.app"],
                ["Web code", `${GITHUB}/Circle`],
                ["Mobile code", `${GITHUB}/Circle-mobile`],
              ]}
              note="Map data © OpenStreetMap contributors."
              background="#b7a6ff"
              ink="#0a1230"
            >
              <div className={`${media} flex items-center pb-10 pl-4 lg:pb-0 lg:pl-0`}>
                <Image
                  src={circleMap}
                  alt="Circle's Explore page: a map of Cairo for finding circles nearby"
                  sizes="(min-width: 64rem) 70vw, 130vw"
                  className="rise w-[135%] max-w-none rounded-2xl shadow-2xl"
                />
              </div>
            </Panel>
          )}

          {shows("Web") && (
            <Panel
              lines={["Gravity", "Egypt"]}
              icon={Box}
              kind="3D event page"
              summary="An event page built around a can you can spin"
              detail="A concept for a Red Bull weekend in Giza, Dahab, Sinai and New Cairo. Drag the can, scroll through the scenes, then judge three complete drafts of the same page against each other."
              tech={["React 19", "Three.js", "GSAP"]}
              links={[
                ["Open the site", "https://redbullevent.vercel.app"],
                ["View the code", `${GITHUB}/Red-bull-event`],
              ]}
              note="Unofficial concept. Not affiliated with Red Bull."
              background="#d6d8d4"
              ink="#0e1116"
            >
              <div className={`${media} flex items-center justify-center pb-10 lg:pb-0`}>
                <Image
                  src={gravityCan}
                  alt="The 3D can from the site, covered in water droplets"
                  sizes="(min-width: 64rem) 40vw, 70vw"
                  className="rise h-auto w-[62%] lg:h-[92%] lg:w-auto"
                />
              </div>
            </Panel>
          )}

          {shows("Mobile") && (
            <Panel
              lines={["Eshtry", "Menny"]}
              icon={ShoppingBag}
              kind="Mobile app"
              summary="A shopping app that remembers your cart"
              detail="Browse, search, save favourites and check out. The cart and wishlist live in SQLite on the phone, so they survive a restart. Clean Architecture with BLoC; the catalogue comes from the FakeStore API."
              tech={["Flutter", "BLoC", "SQLite"]}
              links={[["View the code", `${GITHUB}/Eshtry-menny`]]}
              background="#ff5a70"
              ink="#1c0509"
            >
              <div className={`${media} flex items-start justify-center gap-[4%] overflow-hidden px-4 pb-10 lg:px-0 lg:pr-10 lg:pb-0`}>
                <Phone src={eshtryProduct} alt="Product page for a backpack" className="mt-[16%] w-[31%] [--rise:10rem]" />
                <Phone src={eshtryHome} alt="The Discover screen, with product cards and categories" className="mt-[5%] w-[31%]" />
                <Phone src={eshtryCart} alt="The cart, with two items and a discount" className="mt-[26%] w-[31%] [--rise:14rem]" />
              </div>
            </Panel>
          )}
        </div>

        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-16 sm:py-24">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-[#E1E0CC]">More Projects</h3>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl sm:rounded-3xl border border-white/10 bg-black/40 px-4 sm:px-6">
            {moreProjects
              .filter((project) => shows(project.category))
              .map(({ name, about, tech, repo, live }) => (
                <li
                  key={repo}
                  className="group grid gap-x-8 gap-y-3 py-5 sm:py-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)_10.5rem] lg:items-center"
                >
                  <h4 className="text-lg sm:text-xl font-medium text-white transition-colors group-hover:text-emerald-300">
                    {name}
                  </h4>
                  <p className="text-sm font-light leading-relaxed text-white/70">{about}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {tech.map((t) => (
                      <li key={t} className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-mono text-white/90">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 lg:justify-end">
                    {live && (
                      <a
                        href={live}
                        {...external}
                        aria-label={`${name}, live site`}
                        className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-emerald-300"
                      >
                        Live
                      </a>
                    )}
                    <a
                      href={`${GITHUB}/${repo}`}
                      {...external}
                      aria-label={`${name}, code`}
                      className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium transition-colors hover:bg-white/10"
                    >
                      Code
                    </a>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
