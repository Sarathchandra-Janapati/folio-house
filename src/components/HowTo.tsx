const STEPS = [
  ["Choose a topic", "Press any photo, like Weddings or Sankranti."],
  ["Look at the photos", "Each one has a short tip to help you choose."],
  ["Press the red button", "Amazon opens. Check the price and reviews, then buy there."],
];

export function HowTo() {
  return (
    <ol className="grid gap-8 md:grid-cols-3 md:gap-12">
      {STEPS.map(([t, b], i) => (
        <li key={t} className="flex gap-5">
          <span aria-hidden className="w-9 flex-none text-[64px] font-bold leading-[0.8] [font-family:var(--font-head)]">{i + 1}</span>
          <span><span className="block text-[23px] font-bold leading-tight">{t}</span><span className="mt-1 block text-[17px] text-muted">{b}</span></span>
        </li>
      ))}
    </ol>
  );
}
