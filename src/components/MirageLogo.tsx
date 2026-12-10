import React, { useState } from "react";
import { ASSET_PATHS } from "../data/content";

interface MirageLogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

export const MirageLogo: React.FC<MirageLogoProps> = ({
  className = "",
  size = "md",
}) => {
  const [hasError, setHasError] = useState(false);

  const sizeClasses = {
    xs: "w-7 h-7",
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  return (
    <div
      className={`relative ${sizeClasses[size]} shrink-0 flex items-center justify-center rounded-lg overflow-hidden bg-white border border-slate-200 ${className}`}
    >
      {!hasError ? (
        <img
          src={ASSET_PATHS.logo}
          alt="MIRAGE AI 공식 로고"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-xs font-extrabold tracking-tight text-slate-900">AI</span>
      )}
    </div>
  );
};
