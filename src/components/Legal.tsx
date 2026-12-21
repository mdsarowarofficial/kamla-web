import { T, type L } from "@/lib/i18n";

export function Legal({ title, sections }: { title: L; sections: [L, L][] }) {
  return (
    <section className="page">
      <div className="wrap narrow prose">
        <h1><T {...title} /></h1>
        <p className="draft"><T en="Draft. To be reviewed by a lawyer before it is final." bn="খসড়া। চূড়ান্ত করার আগে আইনজীবী দিয়ে যাচাই করতে হবে।" /></p>
        {sections.map(([h, b]) => (
          <div key={h.en}><h2><T {...h} /></h2><p><T {...b} /></p></div>
        ))}
      </div>
    </section>
  );
}
