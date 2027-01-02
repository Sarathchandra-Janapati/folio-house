"use client";
import { toast } from "sonner";
import { STUDIO } from "@/lib/studio";

// No backend: opens the visitor's email app with the details filled in. They attach the photos there.
export function DesignerForm() {
  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = [`Name: ${f.get("name")}`, `Brand or shop: ${f.get("brand")}`, `Shop or Instagram link: ${f.get("link") || "-"}`, `WhatsApp for orders: ${f.get("wa") || "-"}`, `What I design: ${f.get("design")}`, "", "I am attaching photos of my own designs. Folio House may show them on the website with my name and the links above, after I approve the page."].join("\n");
        window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(`My designs: ${f.get("brand")}`)}&body=${encodeURIComponent(body)}`;
        toast("Opening your email app", { description: `Attach your photos there. If nothing opens, write to ${STUDIO.email}` });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2 [&_input]:!rounded-none [&_input]:!border-[var(--ink)] [&_input]:!text-[18px] [&_label]:!font-[inherit] [&_label]:!text-[18px] [&_label]:!normal-case [&_label]:!tracking-normal [&_label]:!text-[var(--ink)]">
        <div className="field"><label htmlFor="d-name">Your name</label><input id="d-name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="d-brand">Brand or shop name</label><input id="d-brand" name="brand" required autoComplete="organization" /></div>
        <div className="field"><label htmlFor="d-link">Shop or Instagram link, if you have one</label><input id="d-link" name="link" autoComplete="url" /></div>
        <div className="field"><label htmlFor="d-wa">WhatsApp number for orders, if you want it shown</label><input id="d-wa" name="wa" type="tel" inputMode="tel" autoComplete="tel" /></div>
        <div className="field sm:col-span-2"><label htmlFor="d-design">What do you design?</label><input id="d-design" name="design" required /></div>
      </div>
      <button type="submit" className="btn btn-primary w-fit">Write the email</button>
      <p className="muted text-[16px]">Your email app will open. Attach your photos and press send.</p>
    </form>
  );
}
