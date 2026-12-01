import { apiRequest } from "./apiClient";
import { BOOK_PACKAGE,GET_CUSTOMER_BOOKINGS, SUBMIT_CONTACT , GET_MY_BOOKING_BY_ID, CANCEL_BOOKING_BY_ID, BLOCK_BOOKING_BY_ID, UNBLOCK_BOOKING_BY_ID } from "./api";


export async function bookPackage(params) {
  return apiRequest(BOOK_PACKAGE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });
}

export async function getCustomerBooking(params) {
     return apiRequest(GET_CUSTOMER_BOOKINGS)
}

export async function getMyBookingById (id) {
  return await apiRequest(`${GET_MY_BOOKING_BY_ID}/${id}`, {
    method: "GET"
  });
};

export async function cancelBooking (id) {
  return await apiRequest(`${CANCEL_BOOKING_BY_ID}/${id}`, {
    method: "PATCH"
  });
};

export async function blockBooking (id) {
  return await apiRequest(`${BLOCK_BOOKING_BY_ID}/${id}`, {
    method: "PATCH"
  });
};

export async function unblockBooking (id) {
  return await apiRequest(`${UNBLOCK_BOOKING_BY_ID}/${id}`, {
    method: "PATCH"
  });
};

export async function submitContact(params) {
  return apiRequest(SUBMIT_CONTACT,{
    method:"POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  })
  
}

