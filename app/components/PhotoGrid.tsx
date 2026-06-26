interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoGridProps {
  photos: Photo[];
  columns?: 2 | 3;
}

export default function PhotoGrid({ photos, columns = 2 }: PhotoGridProps) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: "4px",
      margin: "2.5rem 0"
    }}>
      {photos.map((photo, i) => (
        <div key={i} style={{ position: "relative", overflow: "hidden" }} className="group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt={photo.alt}
            style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }}
          />
          {photo.caption && (
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "2rem 1rem 0.75rem",
              background: "linear-gradient(transparent, rgba(26,20,16,0.92))",
              transform: "translateY(100%)",
              transition: "transform 250ms ease"
            }} className="group-hover:translate-y-0">
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#C8B49A", letterSpacing: "0.08em" }}>
                {photo.caption}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
