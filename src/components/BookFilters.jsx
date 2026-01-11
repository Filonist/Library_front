export default function BookFilters({ onChange }) {
  return (
    <div className="flex gap-4 mb-4">
      <input
        placeholder="Жанр"
        className="border p-2"
        onChange={(e) => onChange({ genre: e.target.value })}
      />
      <input
        placeholder="Год"
        type="number"
        className="border p-2"
        onChange={(e) => onChange({ year: e.target.value })}
      />
    </div>
  );
}
