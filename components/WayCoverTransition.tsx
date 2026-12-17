// Only the home page and individual readings opt into document transitions.
// The slug is from wayArticles, never from a URL parameter.
export function WayCoverTransition({ slug }: { slug?: string }) {
  return (
    <style href={`way-cover-${slug ?? "home"}`} precedence="way-cover">{`
      @view-transition { navigation: auto; }
      ${slug ? `.way-layout > article > :first-child { view-transition-name: way-${slug}; }` : ""}
      ::view-transition-group(*) {
        animation-duration: 720ms;
        animation-timing-function: cubic-bezier(.19,.72,.22,1);
      }
      ::view-transition-old(*), ::view-transition-new(*) {
        height: 100%;
        object-fit: cover;
        animation-duration: 550ms;
      }
      ::view-transition-group(root), ::view-transition-old(root), ::view-transition-new(root) {
        animation-duration: 250ms;
      }
      @media (prefers-reduced-motion: reduce) {
        ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) {
          animation-duration: 0s;
        }
      }
    `}</style>
  );
}
