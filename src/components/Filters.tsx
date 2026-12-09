import Form from "next/form";
import Link from "next/link";

export interface FilterField { name: string; label: string; options: { value: string; label: string }[]; value?: string }

/** A plain GET form, so filters work without JavaScript and produce shareable URLs. */
export function Filters({ action, fields }: { action: string; fields: FilterField[] }) {
  const active = fields.some((f) => f.value);
  return (
    <Form action={action} className="mt-5 flex flex-wrap items-end gap-2">
      {fields.map((f) => (
        <div key={f.name} className="min-w-[9rem] flex-1 sm:flex-none">
          <label className="label" htmlFor={f.name}>{f.label}</label>
          <select id={f.name} name={f.name} defaultValue={f.value ?? ""} className="input">
            <option value="">All</option>
            {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      ))}
      <button className="btn-primary">Apply</button>
      {active && <Link href={action} className="btn-ghost">Clear</Link>}
    </Form>
  );
}
