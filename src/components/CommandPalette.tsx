import { useCallback, useEffect, useState } from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { matches, type SearchIndex } from "@/lib/search";

export interface PaletteLabels {
  title: string;
  placeholder: string;
  empty: string;
  pages: string;
  posts: string;
  actions: string;
  theme: string;
  lang: string;
  onlyIn: string;
  hint: string;
}

interface Props {
  lang: "pt" | "en";
  labels: PaletteLabels;
}

/** Opens with ⌘K / Ctrl+K, "/", or any element with [data-open-search]. */
export default function CommandPalette({ lang, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<SearchIndex | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("[data-open-search]")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!open || index) return;
    fetch(`/${lang}/search.json`)
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex({ pages: [], posts: [] }));
  }, [open, index, lang]);

  const go = useCallback((href: string) => {
    setOpen(false);
    window.location.href = href;
  }, []);

  const click = useCallback((selector: string) => {
    setOpen(false);
    document.querySelector<HTMLElement>(selector)?.click();
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title={labels.title} description={labels.hint} className="border border-line bg-surf font-mono sm:max-w-xl">
      <Command className="bg-surf" filter={matches}>
      <CommandInput placeholder={labels.placeholder} className="font-mono" />
      <CommandList className="max-h-[min(60vh,420px)]">
        <CommandEmpty className="font-mono text-mu">{labels.empty}</CommandEmpty>
        {index && (
          <>
            <CommandGroup heading={labels.pages}>
              {index.pages.map((p) => (
                <CommandItem key={p.href} value={`page ${p.title}`} onSelect={() => go(p.href)}>
                  <span className="font-sans">{p.title}</span>
                  {p.shortcut && <CommandShortcut>{p.shortcut}</CommandShortcut>}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading={labels.posts}>
              {index.posts.map((p) => (
                <CommandItem key={p.href} value={`${p.title} ${p.hash} ${p.tags.join(" ")}`} onSelect={() => go(p.href)}>
                  <span className="text-xs text-git-hash">{p.hash}</span>
                  <span className="min-w-0 flex-1 truncate font-sans">{p.title}</span>
                  {p.fallback && <span className="rounded border border-line px-1 text-[10px] text-mu">{labels.onlyIn}</span>}
                  <CommandShortcut className="tracking-normal">{p.date}</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading={labels.actions}>
              <CommandItem value="action theme tema" onSelect={() => click("[data-theme-toggle]")}>
                <span className="font-sans">{labels.theme}</span>
                <CommandShortcut>t</CommandShortcut>
              </CommandItem>
              <CommandItem value="action language idioma english português" onSelect={() => click("[data-lang-switch]")}>
                <span className="font-sans">{labels.lang}</span>
                <CommandShortcut>l</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </>
        )}
      </CommandList>
      </Command>
      <div className="flex flex-wrap gap-x-4 border-t border-line px-3 py-2 text-[11.5px] text-mu">{labels.hint}</div>
    </CommandDialog>
  );
}
