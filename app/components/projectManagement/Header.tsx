import React from "react";
import type { LucideIcon } from "lucide-react";

interface TitleProps {
  title: string;
  subtitle: string;
  number?: string | number;
  icon?: LucideIcon;
}

function Header({
  title,
  subtitle,
  number,
  icon,
}: TitleProps) {

  const Icon = icon;

  return (
    <div>
    <div className="flex items-center justify-between w-full gap-3 divide">

     
      <div className="flex items-center gap-3 min-w-0">

        {number !== undefined && (
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xl shrink-0">
            {number}
          </span>
        )}

        <div className="flex flex-col min-w-0">

          <h1 className="text-xl font-semibold">
            {title}
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {subtitle}
          </p>

        </div>

      </div>

    
      {Icon && (
        <div className="flex items-center shrink-0">
          <Icon size={24} />
        </div>
      )}

      

    </div>
    <div className="border-t border-gray-200 dark:border-white/15 my-5" />
    </div>
  );
}

export default Header;