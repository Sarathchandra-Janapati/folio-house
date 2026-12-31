export function BackToList({ close = false }: { close?: boolean }) {
  return <p className="mt-6"><a href="#list" className="inline-flex min-h-11 items-center text-[18px] underline underline-offset-4">{close ? "Close this section" : "Back to the list"}</a></p>;
}
