import { useState } from 'react';

const baseOf = (url) => (url.includes('/:/') ? url.split('/:/')[0] : url);

// An <img> that falls back to the next URL if one fails to load.
// `src` can be one URL or a list; the bare original photo is always tried last.
export default function Photo({ src, alt, className, ...rest }) {
  const list = Array.isArray(src) ? src : [src];
  const candidates = [...new Set([...list, baseOf(list[list.length - 1])])];
  const [i, setI] = useState(0);

  if (i >= candidates.length) {
    return <div className={`${className ?? ''} photo-missing`} role="img" aria-label={alt} />;
  }

  return (
    <img
      className={className}
      src={candidates[i]}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setI((n) => n + 1)}
      {...rest}
    />
  );
}
