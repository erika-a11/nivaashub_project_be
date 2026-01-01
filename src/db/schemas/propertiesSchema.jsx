import React, { useState } from "react";


const propertyTypeOptions = ["apartment", "flat", "room", "house"];

const PropertyForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    ownerId: "",
    title: "",
    description: "",
    price: "",
    address: "",
    beds: "",
    baths: "",
    type: "apartment",
    imageUrl: "",
    badge: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="property-form">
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
        name="address"
        placeholder="Address"
        value={formData.address}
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
      <select name="type" value={formData.type} onChange={handleChange}>
        {propertyTypeOptions.map((type) => (
          <option key={type} value={type}>
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="imageUrl"
        placeholder="Image URL"
        value={formData.imageUrl}
        onChange={handleChange}
      />
      <input
        type="text"
        name="badge"
        placeholder="Badge"
        value={formData.badge}
        onChange={handleChange}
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
      <button type="submit">Submit Property</button>
    </form>
  );
};

export default PropertyForm;
