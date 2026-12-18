import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  credit?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  credit,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = 'object-cover',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#DCE7DF]/45 border border-[#142D29]/12 ${aspectClass}`}
      >
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#DCE7DF] via-[#F5F2EA] to-[#DCE7DF]/70">
            <Compass className="w-8 h-8 text-[#142D29]/50 mb-3" strokeWidth={1.5} />
            <p className="text-sm font-medium text-[#142D29]/80 max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {credit && (
        <figcaption className="mt-2 text-xs text-[#262B29]/65 leading-relaxed">
          {credit}
        </figcaption>
      )}
    </figure>
  );
};
