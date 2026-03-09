"use client";

export default function ModelComparison({ tokenCount }: { tokenCount: number }) {

  const models = [
    { name: "GPT-4", price: 0.03 },
    { name: "GPT-4o", price: 0.005 },
    { name: "GPT-3.5", price: 0.002 },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-3">Model Cost Estimation</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Model</th>
            <th className="p-2 border">Estimated Cost</th>
          </tr>
        </thead>

        <tbody>
          {models.map((m) => (
            <tr key={m.name}>
              <td className="border p-2">{m.name}</td>
              <td className="border p-2">
                ${(tokenCount / 1000 * m.price).toFixed(6)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}