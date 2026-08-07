import { useEffect, useState } from "react";
import {
  createCertification,
  updateCertification,
} from "../services/certificationApi";

export default function CertificationModal({
  open,
  onClose,
  reload,
  userId,
  certification,
}) {
  const [form, setForm] = useState({
     name: "",
    issuingOrganization: "",
    issueDate: "",
    expirationDate: "",
    doesNotExpire: false,
    credentialId: "",
    credentialUrl: ""
  });

  useEffect(() => {
    if (certification) {
  setForm({
    name: certification.name || "",
    issuingOrganization: certification.issuingOrganization || "",
    issueDate: certification.issueDate || "",
    expirationDate: certification.expirationDate || "",
    doesNotExpire: certification.doesNotExpire || false,
    credentialId: certification.credentialId || "",
    credentialUrl: certification.credentialUrl || "",
  });
} else {
  setForm({
    name: "",
    issuingOrganization: "",
    issueDate: "",
    expirationDate: "",
    doesNotExpire: false,
    credentialId: "",
    credentialUrl: "",
  });
}
  }, [certification]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      if (certification) {
        await updateCertification(
          certification.id,
          form
        );
      } else {
        await createCertification(
          userId,
          form
        );
      }

      reload();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to save certification.");
    }
  }

  if (!open) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">

        <div className="modal-header">
          <h2 className="modal-title">
            {certification
              ? "Edit Certification"
              : "Add Certification"}
          </h2>
        </div>

        <div className="modal-body">

          <form onSubmit={handleSubmit}>

            <input
              className="input-field"
              placeholder="Certification Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              className="input-field"
              placeholder="Issuing Organization"
              name="issuingOrganization"
              value={form.issuingOrganization}
              onChange={handleChange}
            />

            <label>Issue Date</label>

            <input
              className="input-field"
              type="date"
              name="issueDate"
              value={form.issueDate}
              onChange={handleChange}
            />

            <label>Expiry Date</label>

            <input
              className="input-field"
              type="date"
              name="expirationDate"
              value={form.expirationDate}
              onChange={handleChange}
            />

            <input
              className="input-field"
              placeholder="Credential ID"
              name="credentialId"
              value={form.credentialId}
              onChange={handleChange}
            />
            
            <input
              className="input-field"
              placeholder="Credential URL"
              name="credentialUrl"
              value={form.credentialUrl}
              onChange={handleChange}
            />
            <label>
            <input
                type="checkbox"
                name="doesNotExpire"
                checked={form.doesNotExpire}
                onChange={(e) =>
                setForm((prev) => ({
                    ...prev,
                    doesNotExpire: e.target.checked,
                }))
                }
            />
            This credential does not expire
            </label>
          </form>

        </div>

        <div className="modal-footer">

          <button
            className="btn-outline"
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn-primary"
            onClick={handleSubmit}
          >
            {certification
              ? "Update"
              : "Save"}
          </button>

        </div>

      </div>
    </div>
  );
}