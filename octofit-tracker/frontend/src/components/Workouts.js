import ResourceTableCard from './ResourceTableCard';

function Workouts() {
  return (
    <ResourceTableCard
      title="Workouts"
      resourcePath="workouts"
      logPrefix="Workouts"
      primaryFields={['name', 'title', 'workout_type']}
      secondaryFields={['difficulty', 'duration', 'goal']}
    />
  );
}

export default Workouts;
