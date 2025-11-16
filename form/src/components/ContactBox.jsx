import React, { useState } from "react";

function ContactBox() {
  // (states)
  
  const [name, setName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!name) newErrors.name = "Name is required";
    if (!lastname) newErrors.lastname = "Last name is required";
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    if (!message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess("");
      return;
    }

    
    setErrors({});
    setSuccess("Form submitted successfully!");
    setName("");
    setLastName("");
    setEmail("");
    setMessage("");
  };

  // (UI)
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <div className="border-4 rounded-3xl bg-white border-green-900 w-full max-w-[600px] p-8 mt-20">
        <h1 className="text-3xl font-medium text-green-950 mb-6">Contact Us</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Name */}
          <label htmlFor="name">Name</label>
          <input
            className="border-2 border-green-900 rounded p-2"
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          {/* Lastname */}
          <label htmlFor="lastname">Last Name</label>
          <input
            className="border-2 border-green-900 rounded p-2"
            type="text"
            id="lastname"
            value={lastname}
            onChange={(e) => setLastName(e.target.value)}
          />
          {errors.lastname && (
            <p className="text-red-500 text-sm">{errors.lastname}</p>
          )}

          {/* Email */}
          <label htmlFor="email">Email</label>
          <input
            className="border-2 border-green-900 rounded p-2"
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}

          {/* Message */}
          <label htmlFor="message">Message</label>
          <textarea
            className="border-2 border-green-900 rounded p-2"
            id="message"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          {errors.message && (
            <p className="text-red-500 text-sm">{errors.message}</p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="bg-green-800 text-white py-3 rounded hover:bg-green-900 mt-4"
          >
            Send
          </button>

          {/* Success message */}
          {success && (
            <p className="text-green-600 font-medium mt-2 text-center">
              {success}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default ContactBox;
