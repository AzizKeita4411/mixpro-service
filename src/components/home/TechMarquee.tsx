import { technologies } from "@/content/site";

/**
 * Bandeau défilant des technologies maîtrisées.
 * Purement décoratif et en boucle CSS (pause au survol, arrêt si mouvement réduit).
 */
export function TechMarquee() {
  const items = [...technologies, ...technologies];

  return (
    <section
      aria-label="Technologies utilisées"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#050a16]/70 py-5 backdrop-blur-sm"
    >
      <div className="anim-pause-hover mask-fade-x flex w-max">
        <ul className="anim-marquee flex w-max shrink-0 items-center gap-10 pr-10">
          {items.map((technology, index) => (
            <li
              key={`${technology}-${index}`}
              aria-hidden={index >= technologies.length}
              className="flex items-center gap-10 whitespace-nowrap font-mono text-[0.72rem] font-medium uppercase tracking-[0.24em] text-white/50"
            >
              <span>{technology}</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-accent-500/80" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
