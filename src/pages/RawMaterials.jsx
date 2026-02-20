import { AppShell } from "../components/AppShell";
import { Card, CardHeader, CardBody, Button, Input, Label } from "../components/ui";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  getRawMaterials,
  createRawMaterial,
  deleteRawMaterial,
  updateRawMaterial,
} from "../api/rawMaterials";

export default function RawMaterials() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", stockQuantity: "" });

  const [search, setSearch] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  function loadRawMaterials() {
    return getRawMaterials()
      .then((res) => setItems(res.data))
      .catch((err) => {
        setError("Erro ao buscar raw materials. Veja o console.");
        console.error(err);
      });
  }

  useEffect(() => {
    loadRawMaterials();
  }, []);

  async function onSubmit(data) {
    setError("");
    try {
      const payload = {
        name: data.name,
        stockQuantity: Number(data.stockQuantity),
      };

      await createRawMaterial(payload);
      reset();
      await loadRawMaterials();
    } catch (err) {
      setError("Erro ao criar raw material. Veja o console.");
      console.error(err);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteRawMaterial(id);
      await loadRawMaterials();
    } catch (err) {
      setError("Erro ao deletar raw material.");
      console.error(err);
    }
  }

  function startEdit(rm) {
    setEditingId(rm.id);
    setEditForm({
      name: rm.name ?? "",
      stockQuantity: rm.stockQuantity ?? 0,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({ name: "", stockQuantity: "" });
  }

  async function saveEdit(id) {
    setError("");
    try {
      await updateRawMaterial(id, {
        name: editForm.name,
        stockQuantity: Number(editForm.stockQuantity),
      });
      cancelEdit();
      await loadRawMaterials();
    } catch (err) {
      setError("Erro ao atualizar raw material. Veja o console.");
      console.error(err);
    }
  }

  const filtered = items.filter((rm) =>
    (rm.name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell title="Raw Materials">
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM CARD */}
        <Card className="lg:col-span-1">
          <CardHeader title="Create raw material" subtitle="Add a new item to stock" />
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <Label>Name</Label>
                <Input
                  placeholder="Raw material name"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <div className="text-sm text-red-600">{errors.name.message}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label>Stock quantity</Label>
                <Input
                  placeholder="0"
                  type="number"
                  step="1"
                  {...register("stockQuantity", {
                    required: "Stock quantity is required",
                    min: { value: 0, message: "Stock must be >= 0" },
                  })}
                />
                {errors.stockQuantity && (
                  <div className="text-sm text-red-600">{errors.stockQuantity.message}</div>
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
            title="Raw materials list"
            subtitle="Edit or remove items"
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
                    <th className="px-4 py-3 font-medium">Stock</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filtered.map((rm) => (
                    <tr key={rm.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{rm.id}</td>

                      <td className="px-4 py-3">
                        {editingId === rm.id ? (
                          <Input
                            className="h-9"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                          />
                        ) : (
                          <span className="text-gray-900">{rm.name}</span>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        {editingId === rm.id ? (
                          <Input
                            className="h-9"
                            type="number"
                            step="1"
                            value={editForm.stockQuantity}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                stockQuantity: e.target.value,
                              }))
                            }
                          />
                        ) : (
                          <span className="text-gray-700">{rm.stockQuantity}</span>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          {editingId === rm.id ? (
                            <>
                              <Button type="button" onClick={() => saveEdit(rm.id)}>
                                Save
                              </Button>
                              <Button type="button" variant="ghost" onClick={cancelEdit}>
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button type="button" variant="ghost" onClick={() => startEdit(rm)}>
                                Edit
                              </Button>
                              <Button
                                type="button"
                                variant="danger"
                                onClick={() => handleDelete(rm.id)}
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
                      <td className="px-4 py-6 text-center text-gray-500" colSpan={4}>
                        No raw materials found.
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
