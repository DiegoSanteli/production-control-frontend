import { api } from "./axios";

export function getAssociations() {
  return api.get("/product-materials");
}

export function createAssociation({ productId, rawMaterialId, requiredQuantity }) {
  return api.post("/product-materials", null, {
    params: { productId, rawMaterialId, requiredQuantity },
  });
}

export function deleteAssociation(id) {
  return api.delete(`/product-materials/${id}`);
}
