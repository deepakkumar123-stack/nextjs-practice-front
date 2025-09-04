import React from "react";
import clsx from "clsx"; // if you don't want this, replace with your own cn()

type AvatarSize = "sm" | "md" | "lg";
type Status = "online" | "offline" | "busy" | "away";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string; // image URL
  alt?: string;
  fallback?: string; // fallback text (e.g., initials)
  size?: AvatarSize;
  status?: Status;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "w-8 h-8 text-xs", // 32px
  md: "w-12 h-12 text-sm", // 48px
  lg: "w-16 h-16 text-lg", // 64px
};

const statusColors: Record<Status, string> = {
  online: "bg-green-500",
  offline: "bg-gray-400",
  busy: "bg-red-500",
  away: "bg-yellow-400",
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  fallback,
  size = "md",
  status,
  className,
  ...props
}) => {
  return (
    <div
      className={clsx(
        "relative flex items-center justify-center rounded-full overflow-hidden bg-gray-200 text-gray-700 font-medium",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span>{fallback}</span>
      )}

      {status && (
        <span
          className={clsx(
            "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white",
            statusColors[status]
          )}
        />
      )}
    </div>
  );
};

export default Avatar;
