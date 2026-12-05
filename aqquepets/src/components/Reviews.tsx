import { Review } from "@/lib/reviews";

function Card({ r }: { r: Review }) {
  return (
    <figure className="review-card" style={{ margin: 0 }}>
      <span className="stars" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(Math.round(r.rating))}</span>
      <blockquote style={{ margin: 0 }}><p>{r.text}</p></blockquote>
      <figcaption className="review-who">
        <span className="avatar" aria-hidden="true">{r.name.charAt(0)}</span>
        <span><b>{r.name}</b><small>{r.location} · Verified buyer</small></span>
      </figcaption>
    </figure>
  );
}

function Ghost() {
  return (
    <div className="review-ghost" aria-hidden="true">
      <div className="ghost-line" style={{ width: 90 }} />
      <div className="ghost-line" />
      <div className="ghost-line" style={{ width: "85%" }} />
      <div className="ghost-line" style={{ width: "60%" }} />
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: "auto" }}>
        <div className="avatar" style={{ background: "#eadfcc" }} />
        <div className="ghost-line" style={{ width: 120 }} />
      </div>
    </div>
  );
}

/** Two rows scrolling in opposite directions. Each row's items are doubled for a seamless loop. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const empty = reviews.length === 0;
  const half = Math.ceil(reviews.length / 2);
  const rowA = empty ? [] : reviews.slice(0, half);
  const rowB = empty ? [] : reviews.slice(half).length ? reviews.slice(half) : rowA;
  const ghosts = Array.from({ length: 8 });

  const row = (items: Review[], dir: "left" | "right") => (
    <div className="marquee">
      <div className={`marquee-track ${dir}`}>
        {empty
          ? [...ghosts, ...ghosts].map((_, i) => <Ghost key={i} />)
          : [...items, ...items].map((r, i) => <Card key={i} r={r} />)}
      </div>
    </div>
  );

  return (
    <div className="reviews">
      <div style={{ display: "grid", gap: 20 }}>
        {row(rowA, "left")}
        {row(rowB, "right")}
      </div>
      {empty && (
        <p className="reviews-empty">
          <strong>Reviews from verified buyers will appear here.</strong> Once a pet goes home, its new family can leave a review.
        </p>
      )}
    </div>
  );
}
