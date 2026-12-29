const STEPS = [
  ["Choose a topic", "Press any photo, like Weddings or Sankranti."],
  ["Look at the photos", "Each one has a short tip to help you choose."],
  ["Press the yellow button", "Amazon opens. Check the price and reviews, then buy there."],
];

export function HowTo() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {STEPS.map(([t, b], i) => (
        <li key={t} className="flex gap-4 rounded-[22px] bg-[#1b1b1e] p-5 ring-1 ring-white/15">
          <span aria-hidden className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#e9cf9f] text-[24px] font-bold text-[#141210]">{i + 1}</span>
          <span><span className="block text-[20px] font-semibold leading-tight">{t}</span><span className="mt-1 block text-[17px] text-muted">{b}</span></span>
        </li>
      ))}
    </ol>
  );
}
