import { useState } from "react";
import { getProductionSuggestion } from "../api/production";

import { AppShell } from "../components/AppShell";
import { Card, CardHeader, CardBody, Button } from "../components/ui";

export default function Production() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const brl = (value) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
      Number(value || 0)
    );

  async function handleGenerate() {
    setError("");
    setLoading(true);
    try {
      const res = await getProductionSuggestion();
      setData(res.data);
    } catch (err) {
      setError("Erro ao buscar sugestão de produção. Veja o console.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const items = data ? (data.items || data.products || []) : [];

  return (
    <AppShell title="Production Suggestion">
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ACTION CARD */}
        <Card className="lg:col-span-1">
          <CardHeader
            title="Generate"
            subtitle="Get the best production plan based on stock"
          />
          <CardBody className="space-y-3">
            <Button onClick={handleGenerate} disabled={loading} className="w-full">
              {loading ? "Loading..." : data ? "Atualizar Sugestão" : "Gerar Sugestão"}
            </Button>

            {!data && (
              <p className="text-sm text-gray-500">
                Clique para gerar uma sugestão.
              </p>
            )}

            {data && (
              <div className="space-y-2">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Total estimated value</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {brl(data.totalValue)}
                  </p>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Items suggested</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {items.length}
                  </p>
                </div>
              </div>
            )}
          </CardBody>
        </Card>

        {/* RESULTS CARD */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Suggested products"
            subtitle="Prioritized by value (based on your backend rules)"
          />
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr className="text-left">
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Quantity</th>
                    <th className="px-4 py-3 font-medium">Unit price</th>
                    <th className="px-4 py-3 font-medium">Estimated</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {items.map((it, idx) => {
                    const productName =
                      it.productName ?? it.product?.name ?? it.name ?? "N/A";
                    const qty = it.quantity ?? it.qty ?? it.amount ?? 0;
                    const unitPrice =
                      it.unitPrice ?? it.price ?? it.product?.price ?? null;

                    const estimated =
                      unitPrice != null
                        ? Number(unitPrice) * Number(qty)
                        : null;

                    return (
                      <tr key={it.productId ?? it.product?.id ?? idx} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-900">{productName}</td>
                        <td className="px-4 py-3 text-gray-700">{qty}</td>
                        <td className="px-4 py-3 text-gray-700">
                          {unitPrice != null ? brl(unitPrice) : "N/A"}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {estimated != null ? brl(estimated) : "N/A"}
                        </td>
                      </tr>
                    );
                  })}

                  {items.length === 0 && (
                    <tr>
                      <td className="px-4 py-6 text-center text-gray-500" colSpan={4}>
                        No suggestion items.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {data && (
              <div className="border-t border-gray-100 px-4 py-3 text-xs text-gray-500">
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
