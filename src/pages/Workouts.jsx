import { useState } from "react";
import WorkoutCard from "../components/WorkoutCard";

const startingWorkouts = [
  { id: 1, name: "Cardio", duration: 30, difficulty: "Beginner" },
  { id: 2, name: "Strength Training", duration: 45, difficulty: "Intermediate" },
  { id: 3, name: "HIIT", duration: 25, difficulty: "Advanced" }
];

export default function Workouts() {
  const [workouts, setWorkouts] = useState(startingWorkouts);
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  function saveWorkout(event) {
    event.preventDefault();
    if (!name.trim() || Number(duration) <= 0) return;

    if (editingId !== null) {
      setWorkouts((old) => old.map((item) =>
        item.id === editingId
          ? { ...item, name: name.trim(), duration: Number(duration), difficulty }
          : item
      ));
      setEditingId(null);
    } else {
      const newWorkout = {
        id: Date.now(),
        name: name.trim(),
        duration: Number(duration),
        difficulty
      };
      setWorkouts((old) => [...old, newWorkout]);
    }

    setName("");
    setDuration("");
    setDifficulty("Beginner");
  }

  function editWorkout(workout) {
    setEditingId(workout.id);
    setName(workout.name);
    setDuration(String(workout.duration));
    setDifficulty(workout.difficulty);
  }

  function deleteWorkout(id) {
    setWorkouts((old) => old.filter((item) => item.id !== id));
  }

  const filteredWorkouts = workouts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1>Workout Management</h1>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search workout"
      />

      <form className="card form" onSubmit={saveWorkout}>
        <h2>{editingId === null ? "Add workout" : "Update workout"}</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Workout name" required />
        <input type="number" min="1" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Duration in minutes" required />
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <button type="submit">{editingId === null ? "Add workout" : "Save changes"}</button>
        {editingId !== null && <button type="button" onClick={() => {
          setEditingId(null); setName(""); setDuration(""); setDifficulty("Beginner");
        }}>Cancel</button>}
      </form>

      <div className="workout-grid">
        {filteredWorkouts.map((workout) => (
          <div className="card" key={workout.id}>
            <WorkoutCard {...workout} />
            <button onClick={() => editWorkout(workout)}>Update</button>{" "}
            <button onClick={() => deleteWorkout(workout.id)}>Delete</button>
          </div>
        ))}
      </div>
      {filteredWorkouts.length === 0 && <p>No matching workouts found.</p>}
    </>
  );
}
