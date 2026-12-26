export default function WorkoutCard({ name, duration, difficulty }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>Duration: {duration} minutes</p>
      <p>Difficulty: {difficulty}</p>
    </article>
  );
}
