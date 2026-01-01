import React, { useState } from "react";

const genderOptions = ["male", "female", "other"];
const educationOptions = ["high-school", "bachelor", "master", "phd", "undisclosable"];
const facultyOptions = ["science", "management", "humanities", "others"];

const RoommateForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    ownerId: "",
    title: "",
    description: "",
    price: "",
    imageUrl: "",
    address: "",
    latitude: "",
    longitude: "",
    beds: "",
    baths: "",
    occupation: "",
    age: "",
    gender: "other",
    faculty: "science",
    education: "high-school",
    isSmoker: false,
    hasPets: false,
    prefGender: "other",
    prefMinAge: 18,
    prefMaxAge: 40,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="roommate-form">
      <input
        type="number"
        name="ownerId"
        placeholder="Owner ID"
        value={formData.ownerId}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        maxLength={300}
      />
      <input
        type="number"
        step="0.01"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="imageUrl"
        placeholder="Image URL"
        value={formData.imageUrl}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="latitude"
        placeholder="Latitude"
        value={formData.latitude}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="longitude"
        placeholder="Longitude"
        value={formData.longitude}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="beds"
        placeholder="Beds"
        value={formData.beds}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="baths"
        placeholder="Baths"
        value={formData.baths}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="occupation"
        placeholder="Occupation"
        value={formData.occupation}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
        required
      />
      <select name="gender" value={formData.gender} onChange={handleChange}>
        {genderOptions.map((g) => (
          <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
        ))}
      </select>
      <select name="faculty" value={formData.faculty} onChange={handleChange}>
        {facultyOptions.map((f) => (
          <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
        ))}
      </select>
      <select name="education" value={formData.education} onChange={handleChange}>
        {educationOptions.map((edu) => (
          <option key={edu} value={edu}>{edu.replace("-", " ")}</option>
        ))}
      </select>
      <label>
        <input
          type="checkbox"
          name="isSmoker"
          checked={formData.isSmoker}
          onChange={handleChange}
        /> Smoker
      </label>
      <label>
        <input
          type="checkbox"
          name="hasPets"
          checked={formData.hasPets}
          onChange={handleChange}
        /> Has Pets
      </label>
      <select name="prefGender" value={formData.prefGender} onChange={handleChange}>
        {genderOptions.map((g) => (
          <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
        ))}
      </select>
      <input
        type="number"
        name="prefMinAge"
        placeholder="Preferred Min Age"
        value={formData.prefMinAge}
        onChange={handleChange}
      />
      <input
        type="number"
        name="prefMaxAge"
        placeholder="Preferred Max Age"
        value={formData.prefMaxAge}
        onChange={handleChange}
      />
      <button type="submit">Submit Roommate</button>
    </form>
  );
};

export default RoommateForm;
