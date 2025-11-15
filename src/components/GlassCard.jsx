export default function GlassCard({ title, text }) {
  return (
    <div className="glass p-6">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p>{text}</p>
    </div>
  );
}
