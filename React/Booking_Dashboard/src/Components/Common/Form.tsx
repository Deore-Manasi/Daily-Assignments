import { useState } from "react";
import "./Form.css";

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "time" | "number" | "select";

  placeholder?: string;
  required?: boolean;

  options?: {
    label: string;
    value: string;
  }[];
}

interface CommonFormProps {
  title: string;
  fields: FormField[];
  onClose: () => void;
  onSubmit: (formData: Record<string, string>) => void;
}

function CommonForm({ title, fields, onClose, onSubmit }: CommonFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // TypeScript automatically infers the React submit event.
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="common-form-overlay">
      <div className="common-form-card">
        <div className="common-form-header">
          <h2>{title}</h2>
          <button type="button" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="common-form-fields">
            {fields.map((field) => (
              <div className="common-form-group" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>

                {field.type === "select" ? (
                  <select
                    id={field.name}
                    name={field.name}
                    required={field.required}
                    value={formData[field.name] ?? ""}
                    onChange={(event) =>
                      handleChange(field.name, event.target.value)
                    }
                  >
                    <option value="">Select {field.label}</option>

                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={formData[field.name] ?? ""}
                    onChange={(event) =>
                      handleChange(field.name, event.target.value)
                    }
                  />
                )}
              </div>
            ))}
          </div>

          <div className="common-form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CommonForm;
