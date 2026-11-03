import { useCallback, useEffect, useId, useRef, useState } from 'react';

export type AlbumGalleryImage = {
  src: string;
  alt?: string;
  caption?: string;
};

type Props = {
  images: AlbumGalleryImage[];
  emptyFolderHint?: string;
};

export default function AlbumGallery({ images, emptyFolderHint = 'src/images/' }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imageReady, setImageReady] = useState(false);
  const captionId = useId();
  const lightboxImgRef = useRef<HTMLImageElement>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const openLightbox = useCallback((index: number) => {
    if (index >= 0 && index < images.length) setLightboxIndex(index);
  }, [images.length]);

  const handleLightboxImageLoad = useCallback(() => setImageReady(true), []);

  const activeImage = lightboxIndex !== null ? images[lightboxIndex] : null;
  const activeImageSrc = activeImage?.src;
  const activeCaption = activeImage?.caption?.trim();

  useEffect(() => {
    if (lightboxIndex === null || !activeImageSrc) return;
    setImageReady(false);
    const img = lightboxImgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setImageReady(true);
    }
  }, [lightboxIndex, activeImageSrc]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const preload = (index: number) => {
      const src = images[index]?.src;
      if (!src) return;
      const img = new Image();
      img.src = src;
    };
    preload((lightboxIndex + 1) % images.length);
    preload((lightboxIndex - 1 + images.length) % images.length);
  }, [lightboxIndex, images]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, images.length, closeLightbox]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  if (images.length === 0) {
    return (
      <p className="text-sm text-[#5a6b52] italic text-center py-8">
        No photos yet — add images to <code className="text-xs">{emptyFolderHint}</code>.
      </p>
    );
  }

  const revealClass = `transition-opacity duration-150 ${imageReady ? 'opacity-100' : 'opacity-0'}`;

  return (
    <>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => openLightbox(i)}
            className="aspect-square overflow-hidden rounded-md border border-[#c4b89a] cursor-pointer hover:border-[#4a7c59] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a7c59]"
          >
            <img
              src={img.src}
              alt={img.alt ?? 'Photo'}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-[20000] flex items-center justify-center bg-black/85 cursor-pointer p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          role="presentation"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 text-white text-3xl leading-none opacity-70 hover:opacity-100 px-2"
            aria-label="Close"
          >
            &times;
          </button>

          {activeCaption ? (
            <div
              className="flex flex-col sm:flex-row items-stretch max-w-[min(95vw,1100px)] max-h-[90vh] rounded-lg overflow-hidden shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-1 min-w-0 items-center justify-center bg-black/40 p-3 sm:p-4">
                <img
                  key={activeImage.src}
                  ref={lightboxImgRef}
                  src={activeImage.src}
                  alt={activeImage.alt ?? 'Enlarged photo'}
                  aria-describedby={imageReady ? captionId : undefined}
                  onLoad={handleLightboxImageLoad}
                  className={`max-h-[50vh] sm:max-h-[85vh] max-w-full sm:max-w-[60vw] object-contain ${revealClass}`}
                />
              </div>
              <div
                id={captionId}
                className={`w-full sm:w-72 lg:w-80 shrink-0 overflow-y-auto bg-[#fffdf8] text-[#3d4f3a] p-4 sm:p-5 text-sm leading-relaxed ${revealClass}`}
              >
                {imageReady ? activeCaption : null}
              </div>
            </div>
          ) : (
            <img
              key={activeImage.src}
              ref={lightboxImgRef}
              src={activeImage.src}
              alt={activeImage.alt ?? 'Enlarged photo'}
              onLoad={handleLightboxImageLoad}
              className={`max-w-[90vw] max-h-[90vh] object-contain rounded shadow-2xl ${revealClass}`}
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </>
  );
}
