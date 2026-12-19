// Line icons from /Users/suvrajeet/icons (24px grid, drawn in currentColor). Metadata stripped; inner SVG only.
const ICONS = {
  "best-value": "<path d=\"M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z\"/>",
  "bone": "<path d=\"M7 7a2.5 2.5 0 1 0-3 3l3 0 7 7v3a2.5 2.5 0 1 0 3-3v0l3 0a2.5 2.5 0 1 0-3-3l-7-7V4a2.5 2.5 0 1 0-3 3z\"/>",
  "discount": "<path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/>",
  "easy-digest": "<path d=\"M12 21c-4.5-2.5-8-6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3.5 7.5-8 10z\"/>",
  "how-to-serve": "<path d=\"M3 12h18\"/><path d=\"M4 12a8 8 0 0 0 16 0\"/><path d=\"M8 8l2-3h4l2 3\"/>",
  "ingredients": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"/><path d=\"M9 8h6M9 12h6M9 16h4\"/>",
  "keeps-busy": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l3 2\"/><path d=\"M9 2h6\"/>",
  "no-chemicals": "<path d=\"M9 3h6\"/><path d=\"M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3\"/><path d=\"M4 4l16 16\"/>",
  "paw": "<circle cx=\"12\" cy=\"15.5\" r=\"4\"/><circle cx=\"6\" cy=\"10\" r=\"1.8\"/><circle cx=\"18\" cy=\"10\" r=\"1.8\"/><circle cx=\"9\" cy=\"5.5\" r=\"1.8\"/><circle cx=\"15\" cy=\"5.5\" r=\"1.8\"/>",
  "protein": "<path d=\"M15.5 4.5a4 4 0 0 1 0 6.5l-6 6\"/><path d=\"M8.5 11l-4 4a2 2 0 1 0 2.8 2.8l4-4\"/><circle cx=\"15\" cy=\"8\" r=\"4.5\"/>",
  "safe-use": "<path d=\"M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
  "secure": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"1\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
  "shipping": "<path d=\"M3 6h11v10H3z\"/><path d=\"M14 9h4l3 3v4h-7\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
  "subscribe": "<path d=\"M4 12a8 8 0 0 1 14-5.3L20 9\"/><path d=\"M20 4v5h-5\"/><path d=\"M20 12a8 8 0 0 1-14 5.3L4 15\"/><path d=\"M4 20v-5h5\"/>",
  "teething": "<path d=\"M7 3c-2 0-3 2-3 4 0 3 1 5 2 8s1 6 3 6 2-4 3-4 1 4 3 4 2-3 3-6 2-5 2-8c0-2-1-4-3-4-2 0-3 1-5 1S9 3 7 3z\"/>",
  "warm-soft": "<path d=\"M8 4c-1 1.5 1 2.5 0 4\"/><path d=\"M12 3c-1 1.5 1 2.5 0 4\"/><path d=\"M16 4c-1 1.5 1 2.5 0 4\"/><path d=\"M4 12h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z\"/>",
  "who-its-for": "<path d=\"M5 9l-1-5 4 3h8l4-3-1 5\"/><path d=\"M5 9c0 6 3 11 7 11s7-5 7-11\"/><circle cx=\"9.5\" cy=\"12\" r=\".6\" fill=\"currentColor\"/><circle cx=\"14.5\" cy=\"12\" r=\".6\" fill=\"currentColor\"/><path d=\"M11 15.5h2l-1 1z\"/>",
  "wholesale": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4z\"/><path d=\"M3 7l9 4 9-4M12 11v10\"/>"
};

export default function Icon({ name, className = "icon" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
  );
}
