import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Layers,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import {
  flashDecks,
  getCards,
  guideSections,
  studyMeta,
} from "@/data/sambaStudy";
import { cn } from "@/lib/utils";

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export const Study = () => {
  const [params, setParams] = useSearchParams();
  const mode = params.get("mode") === "guide" ? "guide" : "cards";
  const deck = params.get("deck") || "All";

  const setMode = (next) => {
    const p = new URLSearchParams(params);
    if (next === "cards") p.delete("mode");
    else p.set("mode", next);
    setParams(p, { replace: true });
  };

  const setDeck = (next) => {
    const p = new URLSearchParams(params);
    if (next === "All") p.delete("deck");
    else p.set("deck", next);
    setParams(p, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-primary"
            >
              ← Portfolio
            </Link>
            <h1 className="truncate text-sm font-semibold sm:text-base">
              {studyMeta.company} · Study
            </h1>
          </div>
          <div className="flex shrink-0 rounded-full border border-border bg-secondary/40 p-1">
            <button
              type="button"
              onClick={() => setMode("cards")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                mode === "cards"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Layers size={14} /> Cards
            </button>
            <button
              type="button"
              onClick={() => setMode("guide")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                mode === "guide"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <BookOpen size={14} /> Guide
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6">
        {mode === "cards" ? (
          <Flashcards deck={deck} onDeckChange={setDeck} />
        ) : (
          <Guide />
        )}
      </main>
    </div>
  );
};

function Guide() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{studyMeta.focus}</p>
      <div className="grid gap-4">
        {guideSections.map((section) => (
          <section
            key={section.id}
            className="rounded-lg border border-border bg-card/50 p-4"
          >
            <h2 className="mb-3 text-base font-semibold">{section.title}</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {section.bullets.map((b) => (
                <li key={b} className="leading-relaxed">
                  · {b}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Tip: switch to <span className="text-foreground">Cards</span> and keep
        this tab open during prep. Space = flip · ←/→ = navigate.
      </p>
    </div>
  );
}

function Flashcards({ deck, onDeckChange }) {
  const base = useMemo(() => getCards(deck), [deck]);
  const [order, setOrder] = useState(() => base.map((_, i) => i));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setOrder(base.map((_, i) => i));
    setIndex(0);
    setFlipped(false);
  }, [base]);

  const card = base[order[index]] || null;
  const total = base.length;

  const go = useCallback(
    (delta) => {
      if (!total) return;
      setFlipped(false);
      setIndex((i) => (i + delta + total) % total);
    },
    [total]
  );

  const reshuffle = () => {
    setOrder(shuffle(base.map((_, i) => i)));
    setIndex(0);
    setFlipped(false);
  };

  const reset = () => {
    setOrder(base.map((_, i) => i));
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight" || e.key === "j") {
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "k") {
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {flashDecks.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => onDeckChange(d)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-colors",
              deck === d
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {total ? index + 1 : 0} / {total}
          {card ? ` · ${card.deck}` : ""}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reshuffle}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 hover:bg-secondary/50"
          >
            <Shuffle size={12} /> Shuffle
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 hover:bg-secondary/50"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      {card ? (
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="group relative flex min-h-[280px] w-full flex-col items-center justify-center rounded-xl border border-border bg-card p-8 text-center shadow-xs transition-colors hover:border-primary/40 sm:min-h-[340px]"
        >
          <span className="mb-4 text-[10px] uppercase tracking-widest text-muted-foreground">
            {flipped ? "Answer" : "Prompt"} · tap or Space
          </span>
          <p className="text-lg font-medium leading-snug sm:text-2xl">
            {flipped ? card.back : card.front}
          </p>
        </button>
      ) : (
        <p className="text-sm text-muted-foreground">No cards in this deck.</p>
      )}

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm hover:bg-secondary/40"
        >
          <ArrowLeft size={16} /> Prev
        </button>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="cosmic-button flex-1 py-3 text-sm"
        >
          Flip
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm hover:bg-secondary/40"
        >
          Next <ArrowRight size={16} />
        </button>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Keys: Space flip · ← → navigate · keep this URL open while you prep
      </p>
    </div>
  );
}
