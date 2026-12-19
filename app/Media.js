import AutoVideo from "./AutoVideo";

// One image slot: muted looping video (photo as poster), else the photo, else a plain "Photo coming soon" box.
// Takes the result of lib/media.js so it works in server and client components alike.
export default function Media({ m, alt = "", parallax = false, className = "" }) {
  const p = parallax ? { "data-parallax": "" } : {};
  let inner;
  if (m?.video) {
    inner = <AutoVideo className="media-fill" src={m.video} poster={m.image ?? undefined} aria-label={alt || undefined} {...p} />;
  } else if (m?.image) {
    inner = <img className="media-fill" src={m.image} alt={alt} decoding="async" {...p} />;
  } else {
    inner = (
      <div className="media-fill media-empty" {...p}>
        <span>Photo coming soon</span>
      </div>
    );
  }
  return <div className={`media ${className}`}>{inner}</div>;
}
