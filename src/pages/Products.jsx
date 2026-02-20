import { AppShell } from "../components/AppShell";
import { Card, CardHeader, CardBody, Button, Input, Label } from "../components/ui";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getProducts, createProduct, deleteProduct, updateProduct } from "../api/products";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", price: "" });
  const [search, setSearch] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const brl = (value) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
      Number(value || 0)
    );

  function loadProducts() {
    return getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => {
        setError("Erro ao buscar products. Veja o console.");
        console.error(err);
      });
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function onSubmit(data) {
    setError("");
    try {
      const payload = {
        name: data.name,
        price: Number(data.price),
      };

      await createProduct(payload);

      reset();
      await loadProducts();
    } catch (err) {
      setError("Erro ao criar product. Veja o console.");
      console.error(err);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      setError("Erro ao deletar product.");
      console.error(err);
    }
  }

  function startEdit(p) {
    setEditingId(p.id);
    setEditForm({ name: p.name ?? "", price: p.price ?? "" });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({ name: "", price: "" });
  }

  async function saveEdit(id) {
    setError("");
    try {
      await updateProduct(id, {
        name: editForm.name,
        price: Number(editForm.price),
      });
      cancelEdit();
      await loadProducts();
    } catch (err) {
      setError("Erro ao atualizar product. Veja o console.");
      console.error(err);
    }
  }

  const filtered = products.filter((p) =>
    (p.name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell title="Products">
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM CARD */}
        <Card className="lg:col-span-1">
          <CardHeader title="Create product" subtitle="Add a new product to the catalog" />
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <Label>Name</Label>
                <Input
                  placeholder="Product name"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <div className="text-sm text-red-600">{errors.name.message}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label>Price</Label>
                <Input
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  {...register("price", {
                    required: "Price is required",
                    min: { value: 0.01, message: "Price must be > 0" },
                  })}
                />
                {errors.price && (
                  <div className="text-sm text-red-600">{errors.price.message}</div>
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
            title="Products list"
            subtitle="Edit or remove products"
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
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Materials</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{p.id}</td>

                      <td className="px-4 py-3">
                        {editingId === p.id ? (
                          <Input
                            className="h-9"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, name: e.target.value }))
                            }
                          />
                        ) : (
                          <span className="text-gray-900">{p.name}</span>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        {editingId === p.id ? (
                          <Input
                            className="h-9"
                            type="number"
                            step="0.01"
                            value={editForm.price}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, price: e.target.value }))
                            }
                          />
                        ) : (
                          <span className="text-gray-700">{brl(p.price)}</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-gray-700">
                        {p.materials ? p.materials.length : 0}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          {editingId === p.id ? (
                            <>
                              <Button type="button" onClick={() => saveEdit(p.id)}>
                                Save
                              </Button>
                              <Button type="button" variant="ghost" onClick={cancelEdit}>
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button type="button" variant="ghost" onClick={() => startEdit(p)}>
                                Edit
                              </Button>
                              <Button
                                type="button"
                                variant="danger"
                                onClick={() => handleDelete(p.id)}
                              >
                                Delete
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td className="px-4 py-6 text-center text-gray-500" colSpan={5}>
                        No products found.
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
