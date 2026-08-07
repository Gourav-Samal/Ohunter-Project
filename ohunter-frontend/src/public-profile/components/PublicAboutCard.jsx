export default function PublicAboutCard({ profile }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>About</h2>
      </div>

      {profile?.about ? (
        <div className="public-card-body">
          <p>{profile.about}</p>
        </div>
      ) : (
        <div className="public-empty">
          No about summary has been added yet.
        </div>
      )}
    </section>
  );
}
