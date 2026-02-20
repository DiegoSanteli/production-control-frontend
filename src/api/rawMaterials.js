import { api } from "./axios";

export function getRawMaterials() {
  return api.get("/raw-materials");
}

export function createRawMaterial(data) {
  return api.post("/raw-materials", data);
}

export function deleteRawMaterial(id) {
  return api.delete(`/raw-materials/${id}`);
}
export function updateRawMaterial(id, data) {
  return api.put(`/raw-materials/${id}`, data);
}
