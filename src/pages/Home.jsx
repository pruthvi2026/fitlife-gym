import { useEffect, useState } from "react";
import members from "../data/members.json";
import WorkoutCard from "../components/WorkoutCard";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../redux/exerciseSlice";

export default function Home() {
  const [time, setTime] = useState(new Date());
  const [memberList, setMemberList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const repetitions = useSelector((state) => state.exercise.repetitions);

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    try {
      setMemberList(members);
      setLoading(false);
    } catch (err) {
      setError("Unable to load member details.");
      setLoading(false);
    }
  }, []);

  return (
    <>
      <h1>Welcome to FitZone!</h1>
      <p>Your fitness journey starts here. Stay active and reach your goals.</p>
      <p><b>Live time:</b> {time.toLocaleTimeString()}</p>

      <h2>Featured workout</h2>
      <WorkoutCard name="Full Body Workout" duration={45} difficulty="Intermediate" />

      <section className="card">
        <h2>Exercise repetition counter (Redux Toolkit)</h2>
        <h3>{repetitions} repetitions completed</h3>
        <button onClick={() => dispatch(increment())}>Increment</button>{" "}
        <button onClick={() => dispatch(decrement())}>Decrement</button>{" "}
        <button onClick={() => dispatch(reset())}>Reset</button>
        <p>{repetitions > 0 ? "Great work! Keep going." : "Start your exercise to track progress."}</p>
      </section>

      <section className="card">
        <h2>Member details</h2>
        {loading && <p>Loading members...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && memberList.map((member) => (
          <p key={member.id}>{member.name} — {member.program}</p>
        ))}
      </section>
    </>
  );
}
