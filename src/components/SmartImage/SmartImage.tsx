import { useEffect, useState } from 'react';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /** Ordered list of candidate URLs (e.g. ['.webp', '.png', '-placeholder.svg']) */
  sources: readonly string[];
}

/**
 * Tries candidate image paths sequentially so dropping a .webp or .png file into
 * public/images/ or public/projects/ automatically overrides the built-in placeholder.
 */
export function SmartImage({ sources, alt, ...rest }: SmartImageProps) {
  const [index, setIndex] = useState(0);
  const sourcesKey = sources.join('|');

  useEffect(() => {
    setIndex(0);
  }, [sourcesKey]);

  const currentSrc = sources[Math.min(index, sources.length - 1)];

  const handleError = () => {
    setIndex((prev) => (prev + 1 < sources.length ? prev + 1 : prev));
  };

  return <img src={currentSrc} alt={alt} onError={handleError} {...rest} />;
}

