import { AppShell } from "../components/AppShell";
import { Card, CardHeader, CardBody, Button, Input, Label } from "../components/ui";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { getProducts } from "../api/products";
import { getRawMaterials } from "../api/rawMaterials";
import { getAssociations, createAssociation, deleteAssociation } from "../api/association";

export default function Association() {
  const [items, setItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [rawMaterials, setRawMaterials] = useState([]);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const qty = (value) =>
    new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 4 }).format(Number(value || 0));

  function loadAll() {
    setError("");
    return Promise.all([getAssociations(), getProducts(), getRawMaterials()])
      .then(([assocRes, prodRes, rmRes]) => {
        setItems(assocRes.data);
        setProducts(prodRes.data);
        setRawMaterials(rmRes.data);
      })
      .catch((err) => {
        setError("Erro ao carregar dados. Veja o console.");
        console.error(err);
      });
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function onSubmit(data) {
    setError("");
    try {
      await createAssociation({
        productId: Number(data.productId),
        rawMaterialId: Number(data.rawMaterialId),
        requiredQuantity: Number(data.requiredQuantity),
      });

      reset();
      await loadAll();
    } catch (err) {
      setError("Erro ao criar association. Veja o console.");
      console.error(err);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteAssociation(id);
      await loadAll();
    } catch (err) {
      setError("Erro ao deletar association. Veja o console.");
      console.error(err);
    }
  }

  const productNameById = useMemo(() => {
    const map = new Map();
    products.forEach((p) => map.set(p.id, p.name));
    return map;
  }, [products]);

  const rmNameById = useMemo(() => {
    const map = new Map();
    rawMaterials.forEach((rm) => map.set(rm.id, rm.name));
    return map;
  }, [rawMaterials]);

  const filtered = items.filter((pm) => {
    const pName = (pm.product?.name || productNameById.get(pm.productId) || "").toLowerCase();
    const rmName = (pm.rawMaterial?.name || rmNameById.get(pm.rawMaterialId) || "").toLowerCase();
    const q = String(pm.requiredQuantity ?? "").toLowerCase();

    const s = search.toLowerCase();
    return pName.includes(s) || rmName.includes(s) || q.includes(s);
  });

  return (
    <AppShell title="Association">
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM CARD */}
        <Card className="lg:col-span-1">
          <CardHeader
            title="Create association"
            subtitle="Link product to raw material"
          />
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <Label>Product</Label>
                <select
                  className="w-full h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  {...register("productId", { required: "Product is required" })}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select product
                  </option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                {errors.productId && (
                  <div className="text-sm text-red-600">{errors.productId.message}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label>Raw material</Label>
                <select
                  className="w-full h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  {...register("rawMaterialId", { required: "Raw material is required" })}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select raw material
                  </option>
                  {rawMaterials.map((rm) => (
                    <option key={rm.id} value={rm.id}>
                      {rm.name}
                    </option>
                  ))}
                </select>
                {errors.rawMaterialId && (
                  <div className="text-sm text-red-600">{errors.rawMaterialId.message}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label>Required quantity</Label>
                <Input
                  placeholder="0.01"
                  type="number"
                  step="0.01"
                  {...register("requiredQuantity", {
                    required: "Required quantity is required",
                    min: { value: 0.01, message: "Must be > 0" },
                  })}
                />
                {errors.requiredQuantity && (
                  <div className="text-sm text-red-600">
                    {errors.requiredQuantity.message}
                  </div>
                )}
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Saving..." : "Create"}
              </Button>
            </form>
          </CardBody>
        </Card>

        {/* TABLE CARD */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Associations list"
            subtitle="Manage links and required quantities"
            right={
              <div className="w-56">
                <Input
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            }
          />
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr className="text-left">
                    <th className="px-4 py-3 font-medium">ID</th>
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Raw material</th>
                    <th className="px-4 py-3 font-medium">Required qty</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filtered.map((pm) => (
                    <tr key={pm.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{pm.id}</td>
                      <td className="px-4 py-3 text-gray-900">{pm.product?.name}</td>
                      <td className="px-4 py-3 text-gray-900">{pm.rawMaterial?.name}</td>
                      <td className="px-4 py-3 text-gray-700">{qty(pm.requiredQuantity)}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            variant="danger"
                            onClick={() => handleDelete(pm.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td className="px-4 py-6 text-center text-gray-500" colSpan={5}>
                        No associations found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
