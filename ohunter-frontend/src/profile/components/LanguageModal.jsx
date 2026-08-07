import { useEffect, useState } from "react";
import {
    createLanguage,
    updateLanguage
} from "../services/languageApi";

export default function LanguageModal({

    open,
    onClose,
    reload,
    userId,
    language

}) {

    const [form, setForm] = useState({

        languageName: "",
        proficiency: ""

    });

    useEffect(() => {

        if (language) {

            setForm({

                languageName: language.languageName || "",
                proficiency: language.proficiency || ""

            });

        } else {

            setForm({

                languageName: "",
                proficiency: ""

            });

        }

    }, [language]);

    function handleChange(event) {

        const { name, value } = event.target;

        setForm(previous => ({

            ...previous,

            [name]: value

        }));

    }

    async function handleSubmit(event) {

        event.preventDefault();

        try {

            if (language) {

                await updateLanguage(

                    language.id,

                    form

                );

            } else {

                await createLanguage(

                    userId,

                    form

                );

            }

            reload();

            onClose();

        } catch (error) {

            console.error(error);

            alert("Failed to save language.");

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

                        {

                            language

                                ? "Edit Language"

                                : "Add Language"

                        }

                    </h2>

                </div>

                <div className="modal-body">

                    <form onSubmit={handleSubmit}>

                        <input
                            className="input-field"
                            placeholder="Language"
                            name="languageName"
                            value={form.languageName}
                            onChange={handleChange}
                        />

                        <select
                            className="input-field"
                            name="proficiency"
                            value={form.proficiency}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select Proficiency
                            </option>

                            <option value="Native">
                                Native
                            </option>

                            <option value="Fluent">
                                Fluent
                            </option>

                            <option value="Professional">
                                Professional
                            </option>

                            <option value="Intermediate">
                                Intermediate
                            </option>

                            <option value="Basic">
                                Basic
                            </option>

                        </select>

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

                        {

                            language

                                ? "Update"

                                : "Save"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}