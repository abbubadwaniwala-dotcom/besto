import { useEffect, useState } from "react";

export function Avatar({
  name,
  imageUrl,
  className,
}: {
  name: string;
  imageUrl?: string | null;
  className: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [imageUrl]);

  if (imageUrl && !imageFailed) {
    return (
      <img
        className={className}
        src={imageUrl}
        alt={`${name}'s profile`}
        onError={() => setImageFailed(true)}
      />
    );
  }

  const initial = name.trim().charAt(0).toLocaleUpperCase() || "?";
  return (
    <span className={`${className} avatar-initial`} role="img" aria-label={`${name}'s profile`}>
      {initial}
    </span>
  );
}
