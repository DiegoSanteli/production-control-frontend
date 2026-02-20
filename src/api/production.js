import { api } from "./axios";

export function getProductionSuggestion() {
  return api.get("/production/suggestion");
}
