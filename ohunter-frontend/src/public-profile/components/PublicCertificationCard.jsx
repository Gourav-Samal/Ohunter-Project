import { formatDateRange, isEmpty } from "../utils/publicProfileUtils";

export default function PublicCertificationCard({
  certifications = [],
}) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Certifications</h2>
      </div>

      {isEmpty(certifications) ? (
        <div className="public-empty">No certifications have been added yet.</div>
      ) : (
        <div className="public-card-body">
          {certifications.map((certification) => (
            <article
              key={certification.id}
              className="public-certification-item"
            >
              <h3>{certification.name}</h3>
              <h4>{certification.issuingOrganization}</h4>
              <p className="public-meta-line">
                {formatDateRange(
                  certification.issueDate,
                  certification.expirationDate,
                  certification.doesNotExpire,
                )}
              </p>
              {certification.credentialId ? (
                <p><strong>Credential ID:</strong> {certification.credentialId}</p>
              ) : null}
              {certification.credentialUrl ? (
                <a href={certification.credentialUrl} target="_blank" rel="noreferrer">
                  View Credential
                </a>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
