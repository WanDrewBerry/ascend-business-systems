
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ExpandableCard({
  children,
  expandLabel = "View details",
  collapseLabel = "Show less",
  title = "",
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();

  return (
    <>

      {/* Expandable Content */}
      <div
        id={contentId}
        className={`grid transition-[grid-template-rows,visibility] duration-200 motion-reduce:transition-none md:visible md:contents ${
          isExpanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden md:contents">
          {children}
        </div>
      </div>

      {/* Mobile Expand / Collapse Button */}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        aria-label={
          title
            ? `${isExpanded ? collapseLabel : expandLabel}: ${title}`
            : undefined
        }
        onClick={() => setIsExpanded((previous) => !previous)}
        className="mt-3 flex min-h-11 w-full items-center justify-between gap-3 rounded-md text-sm font-medium text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) md:hidden"
      >
        <span>
          {isExpanded ? collapseLabel : expandLabel}
        </span>

        <ChevronDown
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

    </>
  );
}
