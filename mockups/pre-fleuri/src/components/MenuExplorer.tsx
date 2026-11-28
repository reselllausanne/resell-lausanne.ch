import { useMemo, useState } from "react";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, ListFilter } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, dishes, type Category } from "@/data/menu";

type Sort = "carte" | "asc" | "desc";

const chip =
  "h-10 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-parchment aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-cream data-[pressed]:border-wine data-[pressed]:bg-wine data-[pressed]:text-cream";

export default function MenuExplorer() {
  const [active, setActive] = useState<Category | "Tout">("Tout");
  const [sort, setSort] = useState<Sort>("carte");

  const list = useMemo(() => {
    const base = active === "Tout" ? dishes : dishes.filter((d) => d.category === active);
    if (sort === "carte") return base;
    const withPrice = base.filter((d) => d.price !== undefined);
    const without = base.filter((d) => d.price === undefined);
    const sorted = [...withPrice].sort((a, b) =>
      sort === "asc" ? a.price! - b.price! : b.price! - a.price!,
    );
    return [...sorted, ...without];
  }, [active, sort]);

  const nextSort: Record<Sort, Sort> = { carte: "asc", asc: "desc", desc: "carte" };
  const sortLabel: Record<Sort, string> = {
    carte: "Ordre de la carte",
    asc: "Prix croissant",
    desc: "Prix décroissant",
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <ToggleGroup
          aria-label="Filtrer la carte par catégorie"
          className="w-max gap-2"
          spacing={2}
          value={[active]}
          onValueChange={(v) => setActive((v[0] as Category | "Tout") ?? "Tout")}
        >
          <ToggleGroupItem value="Tout" className={chip}>
            Tout&nbsp;({dishes.length})
          </ToggleGroupItem>
          {categories.map((c) => (
            <ToggleGroupItem key={c} value={c} className={chip}>
              {c}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <p aria-live="polite" className="flex items-center gap-2">
          <ListFilter className="size-4" aria-hidden />
          {list.length}&nbsp;plat{list.length > 1 ? "s" : ""}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="h-9 rounded-full border-border bg-card px-4 text-foreground"
          aria-label={`Trier la carte. Tri actuel : ${sortLabel[sort]}. Activer pour changer.`}
          onClick={() => setSort(nextSort[sort])}
        >
          {sort === "desc" ? (
            <ArrowDownWideNarrow className="size-4" aria-hidden />
          ) : (
            <ArrowUpNarrowWide className="size-4" aria-hidden />
          )}
          {sortLabel[sort]}
        </Button>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {list.map((d) => (
          <li
            key={d.name}
            className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-[0_1px_0_rgba(94,18,36,0.06)]"
          >
            <div className="min-w-0">
              <h3 className="font-display text-lg leading-snug text-wine-deep">{d.name}</h3>
              {d.note && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d.note}</p>}
              <Badge
                variant="outline"
                className="mt-2 h-6 rounded-full border-sage/40 bg-transparent px-2.5 text-[0.7rem] font-medium tracking-wide text-sage uppercase"
              >
                {d.category}
              </Badge>
            </div>
            {d.price !== undefined && (
              <p className="shrink-0 pt-0.5 font-display text-xl text-wine tabular-nums">
                {d.price}
                <span className="text-xs font-sans tracking-wide text-muted-foreground">&nbsp;CHF</span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
