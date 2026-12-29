import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[50vh] content-center gap-4 py-24">
      <h1 className="display-l">We can’t find that page.</h1>
      <Link href="/" className="btn btn-primary w-fit">Back to Folio House</Link>
    </div>
  );
}
