"use client";

import { useState } from "react";
import { levels, books } from "./data";
import Doodles from "./Doodles";

type Page = "home" | "levels" | "classes" | "subjects" | "science" | "religion" | "book";

import InstallButton from "./InstallButton";

export default function Home() {
  const [page, setPage] = useState<Page>("home");
  const [stack, setStack] = useState<Page[]>([]);
  const [level, setLevel] = useState("");
  const [cls, setCls] = useState("");
  const [subject, setSubject] = useState("");
  const [religion, setReligion] = useState("");
  const [open, setOpen] = useState(false);

  const go = (p: Page) => {
    setStack((s) => [...s, page]);
    setPage(p);
  };

  const back = () => {
    if (stack.length) {
      setPage(stack[stack.length - 1]);
      setStack((s) => s.slice(0, -1));
    } else {
      setPage("home");
    }
  };

  let crumb = "";
  let heading = "";
  let desc = "";
  let tiles: { label: string; onClick: () => void }[] = [];
  let links: [string, string][] = [];

  if (page === "levels") {
    crumb = "HOME";
    heading = "Choose your level";
    desc = "Select a level to see its classes.";
    tiles = Object.keys(levels).map((l) => ({
      label: l,
      onClick: () => { setLevel(l); go("classes"); },
    }));
  } else if (page === "classes") {
    crumb = level.toUpperCase();
    heading = "Choose your class";
    desc = "Select a class to see its subjects.";
    tiles = levels[level].map((c) => ({
      label: c,
      onClick: () => { setCls(c); go("subjects"); },
    }));
  } else if (page === "subjects") {
    crumb = level.toUpperCase() + " / " + cls;
    heading = cls + " Subjects";
    desc = "Choose a subject to see its books.";
    tiles = Object.keys(books[cls]).map((s) => ({
      label: s,
      onClick: () => {
        setSubject(s);
        const isGroup = typeof books[cls][s] === "object" && !Array.isArray(books[cls][s]);
        if (s === "Religion") go("religion");
        else if (s === "Science" && isGroup) go("science");
        else go("book");
      },
    }));
  } else if (page === "science") {
    crumb = cls + " / SCIENCE";
    heading = "Science";
    desc = "Choose a science subject.";
    tiles = Object.keys(books[cls]["Science"]).map((s) => ({
      label: s,
      onClick: () => { setSubject(s); go("book"); },
    }));
  } else if (page === "religion") {
    crumb = cls + " / RELIGION";
    heading = "Religion";
    desc = "Choose your religion.";
    tiles = Object.keys(books[cls]["Religion"]).map((r) => ({
      label: r,
      onClick: () => { setReligion(r); go("book"); },
    }));
  } else if (page === "book") {
    if (subject === "Religion") {
      heading = religion + " Religion";
      links = books[cls]["Religion"][religion];
    } else if (["Biology", "Physics", "Chemistry"].includes(subject)) {
      heading = subject;
      links = books[cls]["Science"][subject];
    } else {
      heading = subject;
      links = books[cls][subject];
    }
    crumb = cls + " / " + heading.toUpperCase();
    desc = links && links.length ? "Select a book to open it." : "No book link has been added yet.";
  }

  return (
    <div className="app">
      <InstallButton />
      <Doodles />

      <div className="container">
        {page === "home" ? (
          <section className="home">
            <p className="subtitle">LEARN • EXPLORE • CREATE</p>
            <h1>NoBagDays</h1>
            <p className="description">Your school learning space.</p>

            <button
              className={"bag" + (open ? " open" : "")}
              aria-label="Open backpack"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <span className="strap"></span>
              <span className="bodybag"></span>
              <span className="pocket"></span>
              <span className="flap"></span>
              <span className="sign">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <rect x="76" y="18" width="8" height="64" rx="2" fill="#fff9e9" stroke="#455b61" strokeWidth="3" />
                  <rect x="16" y="12" width="62" height="76" rx="7" fill="#7fb7b0" stroke="#455b61" strokeWidth="4" />
                  <rect x="16" y="12" width="12" height="76" rx="5" fill="#5f9a92" stroke="#455b61" strokeWidth="4" />
                  <path d="M38 30h30M38 40h20" stroke="#fff9e9" strokeWidth="4" strokeLinecap="round" />
                  <path d="M24 24L80 80M80 24L24 80" stroke="#fff9e9" strokeWidth="18" strokeLinecap="round" />
                  <path d="M24 24L80 80M80 24L24 80" stroke="#e0443c" strokeWidth="10" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            <p className="hint">{open ? "Surprise! NO BOOKS!" : "Tap the backpack to open it."}</p>
            <button
              className="enter"
              onClick={() => { setStack(["home"]); setPage("levels"); }}
            >
              ENTER →
            </button>
          </section>
        ) : (
          <section className="menu">
            <button className="back" onClick={back}>← Back</button>
            <p className="breadcrumb">{crumb}</p>
            <h2>{heading}</h2>
            <p className="menu-description">{desc}</p>
            <div className="tiles">
              {tiles.map((t) => (
                <button key={t.label} className="tile" onClick={t.onClick}>
                  {t.label}
                </button>
              ))}
              {(links || []).map(([name, url]) => (
                <a key={name} className="tile" href={url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}