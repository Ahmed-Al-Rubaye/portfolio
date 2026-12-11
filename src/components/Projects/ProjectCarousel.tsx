import { useRef, useState, type PointerEvent } from "react";
import { useTranslation } from "react-i18next";
import type { Project, ProjectKey } from "../../data/projects";

interface ProjectCarouselProps {
  projects: readonly Project[];
  selectedKey: ProjectKey;
  onSelect: (key: ProjectKey) => void;
}

const DRAG_THRESHOLD = 5;

export default function ProjectCarousel({ projects, selectedKey, onSelect }: ProjectCarouselProps) {
  const { t } = useTranslation();
  const drag = useRef<{ startX: number; startLeft: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [dragging, setDragging] = useState(false);
  // Up to 5 cards stretch to fill the row; more than that and the row scrolls.
  const fill = projects.length <= 5;

  // Mouse drag-to-scroll. Touch and pen use the browser's native scrolling.
  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    justDragged.current = false;
    drag.current = { startX: e.clientX, startLeft: e.currentTarget.scrollLeft, moved: false };
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      drag.current.moved = true;
      setDragging(true);
    }
    if (drag.current.moved) e.currentTarget.scrollLeft = drag.current.startLeft - dx;
  }

  function endDrag() {
    if (!drag.current) return;
    justDragged.current = drag.current.moved;
    drag.current = null;
    setDragging(false);
  }

  function handleSelect(key: ProjectKey) {
    // A drag that ends on a card must not count as a click.
    if (justDragged.current) {
      justDragged.current = false;
      return;
    }
    onSelect(key);
  }

  return (
    <div
      className={`-mx-1 flex h-[22rem] items-center lg:h-[28rem] pointer-coarse:snap-x pointer-coarse:snap-mandatory gap-5 overflow-x-auto overflow-y-hidden px-1 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      {projects.map((proj, index) => {
        const isSelected = proj.key === selectedKey;
        return (
          <button
            key={proj.key}
            type="button"
            onClick={() => handleSelect(proj.key)}
            aria-pressed={isSelected}
            className={`project-card ${fill ? "project-card--fill" : ""} clip-cut relative cursor-[inherit] overflow-hidden border-t-6 bg-slate-800 text-left outline-none focus-visible:border-amber-400 ${isSelected ? "border-amber-600" : "border-slate-600"} ${dragging ? "pointer-events-none" : ""}`}
          >
            {proj.image ? (
              <img src={proj.image} alt="" draggable={false} className="project-card-image" />
            ) : (
              <div aria-hidden="true" className="project-card-image bg-grid bg-slate-800" />
            )}

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-slate-900/80 px-4.5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="text-3xl leading-none font-bold text-amber-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-bold whitespace-nowrap uppercase">{proj.name}</h2>
              </div>
              <p className="project-card-desc text-indigo-200">{t(`projects.oneLiners.${proj.key}`)}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
