import { isEmpty } from "../utils/publicProfileUtils";

export default function PublicSkillsCard({ skills = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Skills</h2>
      </div>

      {isEmpty(skills) ? (
        <div className="public-empty">No skills have been added yet.</div>
      ) : (
        <div className="public-card-body">
          <div className="public-skills-grid">
            {skills.map((skill) => (
              <article key={skill.id} className="public-skill-chip-card">
                <h3>{skill.skillName}</h3>
                <p>{skill.proficiency || "Not specified"}</p>
                <span>{skill.yearsOfExperience ?? 0} years</span>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
