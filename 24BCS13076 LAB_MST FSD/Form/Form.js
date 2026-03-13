import { useState } from 'react';

export default function Form() {
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="user-form-wrapper">
      <h1>User Info Form</h1>

      <form onSubmit={handleSubmit} className="user-form">
        <label>
          Name
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Age
          <input
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            min="0"
            required
          />
        </label>

        <button type="submit">Submit</button>
      </form>

      {saved && (
        <div className="saved-message">
          <p>Data Saved Successfully..</p>
          <div className="saved-data">
            <p>
              <strong>Name:</strong> {formData.name}
            </p>
            <p>
              <strong>Email:</strong> {formData.email}
            </p>
            <p>
              <strong>Age:</strong> {formData.age}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
