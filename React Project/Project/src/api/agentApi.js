import { apiRequest } from "./apiClient";
import { GET_ENQUIRIES, GET_ENQUIRIES_ID, UPDATE_ENQUIRIES_ACTION } from "./api";

export async function getEnquiries() {
    return apiRequest(GET_ENQUIRIES);
}

export async function getEnquiriesById(id) {
    return apiRequest(`${GET_ENQUIRIES_ID}/${id}`);
}

export async function updateEnqury(id, action) {
  return apiRequest(`${UPDATE_ENQUIRIES_ACTION}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(action),
  });
}

