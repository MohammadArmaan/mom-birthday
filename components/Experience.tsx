"use client";
import { Fragment, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LangProvider, useLang } from "./LangContext";
import LangPicker from "./LangPicker";
import { MusicProvider, useMusic } from "./MusicContext";
import MusicButton from "./MusicButton";
import Envelope from "./Envelope";
import Petals from "./Petals";
import Progress from "./Progress";
import Hero from "./sections/Hero";
import Story from "./sections/Story";
import Portrait from "./sections/Portrait";
import Reasons from "./sections/Reasons";
import Numbers from "./sections/Numbers";
import Wishes from "./sections/Wishes";
import Letter from "./sections/Letter";
import Finale from "./sections/Finale";

gsap.registerPlugin(ScrollTrigger);

function Inner() {
  const [opened, setOpened] = useState(false);
  const { play } = useMusic();
  const { lang } = useLang();

  useEffect(() => {
    history.scrollRestoration = "manual"; window.scrollTo(0, 0);
    document.body.classList.add("locked");
    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    return () => removeEventListener("load", refresh);
  }, []);

  // text length changes per language, so re-measure pinned sections
  useEffect(() => { const id = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(id); }, [lang]);

  const open = () => {
    play();
    document.body.classList.remove("locked");
    setOpened(true);
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  return (
    <main>
      <MusicButton />
      {opened && <LangPicker className="fixed left-4 top-4 z-50 sm:left-6 sm:top-6" />}
      <Progress />
      <Petals />
      <AnimatePresence>{!opened && <Envelope onOpen={open} />}</AnimatePresence>
      <Fragment key={lang}>
      <Hero started={opened} />
      <Story />
      <Portrait />
      <Reasons />
      <Numbers />
      <Wishes />
      <Letter />
      <Finale />
      </Fragment>
    </main>
  );
}

export default function Experience() {
  return <LangProvider><MusicProvider><Inner /></MusicProvider></LangProvider>;
}
