import { isEmpty } from "../utils/publicProfileUtils";

export default function PublicFeaturedCard({ featured = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Featured</h2>
      </div>

      {isEmpty(featured) ? (
        <div className="public-empty">No featured items available.</div>
      ) : (
        <div className="public-card-body">
          {featured.map((item) => (
            <article
              key={item.id}
              className="public-featured-item"
            >
              <div className="public-featured-top">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description || "No description provided."}</p>
                </div>
                <span className="badge chip chip-soft">
                  {item.type || "Featured"}
                </span>
              </div>

              <div className="public-featured-links">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    Open Link
                  </a>
                ) : null}
                {item.fileUrl ? (
                  <a href={item.fileUrl} target="_blank" rel="noreferrer">
                    View File
                  </a>
                ) : null}
                {item.imageUrl ? (
                  <a href={item.imageUrl} target="_blank" rel="noreferrer">
                    View Image
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
