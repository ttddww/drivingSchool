import { useState } from "react";

export default function Payment() {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Payment of $${amount} submitted!`);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Payment</h2>
      <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="block w-full mb-2 p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}
