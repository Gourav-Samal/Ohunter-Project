import { useRef } from "react";

import useResume from "../hooks/useResume";

export default function ResumeCard({ userId }) {

  const {

    resume,

    loading,

    uploading,

    upload,

    update,

    remove,

    download,

  } = useResume(userId);

  const fileInputRef = useRef(null);

  function handleChooseFile() {

    fileInputRef.current.click();

  }

  async function handleFileChange(event) {

    const file = event.target.files[0];

    if (!file) {
      return;
    }

    try {

      if (resume) {

        await update(file);

      } else {

        await upload(file);

      }

      alert("Resume uploaded successfully.");

    } catch (error) {

      console.error(error);

      alert("Failed to upload resume.");

    }

    event.target.value = "";

  }

  async function handleDelete() {

    if (!window.confirm("Delete your resume?")) {
      return;
    }

    try {

      await remove();

      alert("Resume deleted.");

    } catch (error) {

      console.error(error);

      alert("Failed to delete resume.");

    }

  }

  if (loading) {

    return (

      <section className="card profile-card">

        <h2>Resume</h2>

        <p>Loading...</p>

      </section>

    );

  }

  return (

    <section className="card profile-card">

      <div className="card-header">

        <h2>Resume</h2>

      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {

        resume

          ?

          <>

            <p>

              <strong>Current Resume</strong>

            </p>

            <p>

              {resume.fileName}

            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
                flexWrap: "wrap",
              }}
            >

              <button
                className="btn-primary"
                onClick={handleChooseFile}
                disabled={uploading}
              >

                Replace Resume

              </button>

              <button
                className="btn-outline"
                onClick={download}
              >

                Download

              </button>

              <button
                className="btn-danger"
                onClick={handleDelete}
              >

                Delete

              </button>

            </div>

          </>

          :

          <>

            <p>

              No resume uploaded.

            </p>

            <button
              className="btn-primary"
              onClick={handleChooseFile}
              disabled={uploading}
            >

              {

                uploading

                  ? "Uploading..."

                  : "Upload Resume"

              }

            </button>

          </>

      }

    </section>

  );

}