import ResourceTableCard from './ResourceTableCard';

function Activities() {
  return (
    <ResourceTableCard
      title="Activities"
      resourcePath="activities"
      logPrefix="Activities"
      primaryFields={['activity_type', 'name', 'title']}
      secondaryFields={['duration', 'distance', 'date', 'notes']}
    />
  );
}

export default Activities;
