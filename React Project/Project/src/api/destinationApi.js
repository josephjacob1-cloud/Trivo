
import { apiRequest } from "./apiClient";
import { DISABLE_DESTINATION, ENABLE_DESTINATION, DESTINATION_CATEGORY, ADD_DESTINATION, GET_DESTINATION, UPDATE_DESTINATION, GET_DESTINATION_IMAGES_ID } from "./api";

export async function getDestinationCategory() {
  return apiRequest(DESTINATION_CATEGORY);
}

export async function getAllDestinations(active=true) {
  return apiRequest(`${GET_DESTINATION}?active=${active}`);
}

export async function getDestinationById(id) {
  return apiRequest(`/destination/${id}`);
}

export async function addDestination(destination) {
  return apiRequest(ADD_DESTINATION, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(destination),
  });
}


export async function deactivateDestination(id) {
  return apiRequest(`${DISABLE_DESTINATION}/${id}`, {
    method: 'PATCH',
  })
}

export async function activateDestination(id) {
  return apiRequest(`${ENABLE_DESTINATION}/${id}`, {
    method: 'PATCH',
  })
}

export async function updateDestination(id, destination) {
  return apiRequest(`${UPDATE_DESTINATION}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(destination),
  });
}

export async function getDestinationImages(destinationId) {
    return apiRequest(`${GET_DESTINATION_IMAGES_ID}/${destinationId}`
    );
}