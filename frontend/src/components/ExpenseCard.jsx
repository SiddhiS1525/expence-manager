export default function ExpenseCard({ item, onDelete }) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold">{item.title}</h2>
      <p className="text-gray-600">{item.category}</p>
      <p className="text-green-600 font-bold">₹{item.amount}</p>
      <p>{new Date(item.date).toDateString()}</p>

      <div className="flex gap-3 mt-2">
        <a
          href={`/expenses/${item._id}/edit`}
          className="text-blue-500 underline"
        >
          Edit
        </a>
        <button className="text-red-500" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
