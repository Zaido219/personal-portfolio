import type { TechStackItemProps } from "../../interface/types";

const TechStackItem: React.FC<TechStackItemProps> = ({ name, icon, color }) => {
  return (
    <div className="group flex flex-col items-center justify-center gap-2 p-2 transition-transform duration-200 hover:-translate-y-1 cursor-none select-none">
      {/* [&>svg] forces width and height directly onto the rendered SVG */}
      <div 
        className="[&>svg]:w-11 [&>svg]:h-11 sm:[&>svg]:w-13 sm:[&>svg]:h-13 transition-transform duration-200 group-hover:scale-110 flex items-center justify-center drop-shadow-sm"
        style={{ color: color ?? "currentColor" }}
      >
        {icon}
      </div>

      <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400 group-hover:text-[var(--color-sunset-dusk)] dark:group-hover:text-[var(--color-sunset-peach)] transition-colors text-center line-clamp-1">
        {name}
      </span>
    </div>
  );
};

export default TechStackItem;