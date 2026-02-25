export default function FeatureCard({ title }) {
  return (
    <div className="card">
      <div className="icon">🌿</div>
      <p>{title}</p>
    </div>
  );
}