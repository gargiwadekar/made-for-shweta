import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Music, Pause, Play, Sparkles, Star, WandSparkles } from "lucide-react";
import "./styles.css";

const memories = [
  ["/assets/pic1.jpg", "That laugh", "The one that turns an ordinary day into a tiny festival."],
  ["/assets/pic2.jpg", "Our chaos", "Half planned, fully dramatic, somehow always perfect."],
  ["/assets/pic3.jpg", "Soft moments", "The little check-ins that quietly mean everything."],
  ["/assets/pic4.jpg", "Main character days", "When the whole world seemed to glow around you."]
];


const reasons = [
  "You make people feel chosen, not just included.",
  "Your heart is soft in the bravest possible way.",
  "You turn tiny moments into memories worth keeping.",
  "You are warmth, sparkle, and sincerity in one person.",
  "You listen like love is a language you invented.",
  "You make friendship feel safe, funny, and magical."
];

const timeline = [
  ["First hello", "A small beginning that quietly became a favorite chapter."],
  ["Inside jokes", "The kind that make no sense to anyone else and perfect sense to us."],
  ["Hard days", "Proof that real friendship stays gentle even when life is loud."],
  ["Today", "A birthday wrapped in gratitude, wishes, and all my love."]
];

const funnyBits = [
  "Our plans: elegant. Our execution: suspiciously cinematic.",
  "The number of times we said 'one last thing' deserves its own documentary.",
  "Some memories are blurry because we were laughing too hard to function.",
  "Best friend math: one tiny update becomes a three-hour conference."
];

function useAmbientMusic() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/assets/music.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.25;
    }

    await audioRef.current.play();
    setPlaying(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };

  useEffect(() => {
    const wake = () => start().catch(() => undefined);
    window.addEventListener("pointerdown", wake, { once: true });
    start().catch(() => undefined);
    return () => window.removeEventListener("pointerdown", wake);
  }, []);

  return { playing, start, pause };
}


function FloatingMagic() {
  const items = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 29) % 100}%`,
        delay: (i % 11) * 0.55,
        duration: 8 + (i % 7),
        symbol: ["✦", "♡", "✧", "⋆", "🦋"][i % 5],
        size: 13 + (i % 5) * 4
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {items.map((item) => (
        <motion.span
          key={item.id}
          className="absolute bottom-[-10vh] text-white/80 drop-shadow-[0_0_12px_rgba(255,151,207,0.9)]"
          style={{ left: item.left, fontSize: item.size }}
          animate={{ y: ["0vh", "-115vh"], x: [0, item.id % 2 ? 34 : -24], opacity: [0, 0.95, 0] }}
          transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  );
}

function Section({ eyebrow, title, children, className = "" }) {
  return (
    <motion.section
      className={`relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 ${className}`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="mb-3 font-hand text-3xl text-pink-500">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold text-ink sm:text-6xl">{title}</h2>
      {children}
    </motion.section>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -140]);
  const { playing, start, pause } = useAmbientMusic();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-cream font-body text-ink">
      {!loaded && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#fff6fb]" exit={{ opacity: 0 }}>
          <div className="text-center">
            <motion.div
              className="mx-auto mb-5 grid size-20 place-items-center rounded-full bg-white/70 shadow-glow"
              animate={{ scale: [1, 1.08, 1], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <WandSparkles className="text-pink-500" />
            </motion.div>
            <p className="font-hand text-4xl text-pink-500">Preparing your surprise...</p>
          </div>
        </motion.div>
      )}

      <FloatingMagic />

      <button
        className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full border border-white/60 bg-white/55 text-pink-500 shadow-glass backdrop-blur-xl transition hover:scale-105 hover:bg-white/80"
        onClick={playing ? pause : start}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Pause size={21} /> : <Play size={21} />}
      </button>

      <section className="relative grid min-h-screen place-items-center overflow-hidden px-5 text-center">
        <motion.img
          src="/assets/dreamy-shweta-hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          style={{ y: heroY }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.22),rgba(255,235,247,0.72)_45%,rgba(218,205,255,0.62))]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
        <motion.div
          className="relative z-20 max-w-5xl"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <motion.p
            className="mb-4 font-hand text-4xl text-pink-500 sm:text-6xl"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            a tiny universe made for you
          </motion.p>
          <h1 className="text-balance font-display text-6xl font-extrabold leading-tight text-ink drop-shadow-[0_8px_35px_rgba(255,255,255,0.85)] sm:text-8xl lg:text-9xl">
            Happy Birthday Shweta 💖
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#6d5870] sm:text-xl">
            Today is wrapped in soft light, favorite memories, silly laughter, and the kind of friendship that feels like home.
          </p>
          <motion.a
            href="#memories"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/50 px-7 py-4 font-semibold text-pink-600 shadow-glass backdrop-blur-xl transition hover:bg-white/80"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles size={19} /> Open the surprise
          </motion.a>
        </motion.div>
      </section>

      <Section eyebrow="our little museum" title="Memory Gallery" className="pt-10" id="memories">
        <div id="memories" className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {memories.map((memory, index) => { const [, title, caption] = memory;
          return (

            <motion.article
              key={title}
              className="polaroid group rotate-[-2deg] bg-white p-4 shadow-glass odd:rotate-[2deg]"
              whileHover={{ rotate: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
            >
              <img src={memory[0]} alt={memory[1]} className="aspect-[4/5] w-full rounded-sm object-cover"
            />
              <h3 className="mt-4 font-hand text-3xl text-pink-500">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#735f77]">{caption}</p>
            </motion.article>
         ); })}
        </div>
      </Section>

      <Section eyebrow="things I hope you never forget" title="Handwritten Notes">
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            "You are so deeply loved, not only on your birthday, but in the small quiet spaces between ordinary days.",
            "I hope this year gives you softness where you need rest, courage where you need beginnings, and joy that arrives loudly.",
            "Thank you for being the kind of friend whose presence makes everything feel a little lighter."
          ].map((note) => (
            <motion.div key={note} className="glass-note p-7" whileHover={{ y: -6 }}>
              <Heart className="mb-5 fill-pink-300 text-pink-400" />
              <p className="font-hand text-3xl leading-9 text-[#684a68]">{note}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="six sparkling truths" title="Reasons Why You're Special">
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason}
              className="special-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Star className="mb-5 fill-yellow-200 text-yellow-400" />
              <p className="text-lg font-semibold leading-7">{reason}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="chapter by chapter" title="Cute Friendship Timeline">
        <div className="mt-12 space-y-6">
          {timeline.map(([title, text], index) => (
            <motion.div
              key={title}
              className="timeline-row"
              initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-pink-500 shadow-glow">{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-[#735f77]">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="because we are unserious sometimes" title="Funny Memories">
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {funnyBits.map((bit) => (
            <motion.div key={bit} className="rounded-[28px] border border-white/70 bg-white/45 p-7 shadow-glass backdrop-blur-xl" whileHover={{ rotate: -1, scale: 1.01 }}>
              <p className="font-hand text-4xl leading-10 text-[#6b4a77]">{bit}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="open when your heart needs it" title="A Wish Letter">
        <motion.div className="letter mt-10 p-8 sm:p-12" whileHover={{ y: -4 }}>
          <p className="font-hand text-4xl leading-[1.25] text-[#5f4263] sm:text-5xl">
            Dear Shweta,
            <br />
            May this birthday remind you that you are a rare kind of beautiful: the kind that makes people feel safe, seen, and a little more hopeful. I hope your life keeps surprising you with gentle miracles, loud laughter, pretty skies, and people who love you exactly as you are.
            <br />
            <span className="mt-6 block">You deserve a year that feels like your favorite song playing at golden hour.</span>
          </p>
        </motion.div>
      </Section>

      <section className="relative grid min-h-[86vh] place-items-center overflow-hidden px-5 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,190,220,0.55),rgba(216,207,255,0.55)_42%,rgba(255,247,233,1)_78%)]" />
        <motion.div
          className="relative z-20 max-w-4xl"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="font-hand text-5xl text-pink-500 sm:text-7xl">one last wish</p>
          <h2 className="mt-5 text-balance font-display text-5xl font-extrabold text-ink sm:text-7xl">
            May your heart always find reasons to glow.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#6d5870]">
            Happy birthday, Shweta. You are loved more than words can hold, and this tiny corner of the internet is proof.
          </p>
        </motion.div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
