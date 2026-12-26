import { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({ name: "", email: "", program: "" });
  const [members, setMembers] = useState([]);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.program) {
      setMessage("Please enter a valid name, email and fitness program.");
      return;
    }

    const newMember = { id: Date.now(), ...form };
    setMembers((oldMembers) => [...oldMembers, newMember]);
    setMessage(`Thank you, ${form.name}! Your registration is confirmed.`);
    setForm({ name: "", email: "", program: "" });
  }

  return (
    <>
      <h1>Membership Registration</h1>
      <form className="card form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />

        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />

        <label>Fitness program</label>
        <select name="program" value={form.program} onChange={handleChange} required>
          <option value="">Select a program</option>
          <option>Strength Training</option>
          <option>Cardio Fitness</option>
          <option>Yoga and Flexibility</option>
        </select>

        <button type="submit">Register</button>
      </form>

      {message && <p className="success">{message}</p>}

      <h2>Registered in this session</h2>
      {members.map((member) => (
        <p key={member.id}>{member.name} — {member.email} — {member.program}</p>
      ))}
    </>
  );
}
