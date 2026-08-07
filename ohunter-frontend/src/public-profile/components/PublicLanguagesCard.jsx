import { isEmpty } from "../utils/publicProfileUtils";

export default function PublicLanguagesCard({ languages = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Languages</h2>
      </div>

      {isEmpty(languages) ? (
        <div className="public-empty">No languages have been added yet.</div>
      ) : (
        <div className="public-card-body">
          {languages.map((language) => (
            <article
              key={language.id}
              className="public-language-item"
            >
              <h3>{language.languageName}</h3>
              <p>{language.proficiency || "Not specified"}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
