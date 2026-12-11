import { apiRequest } from "./apiClient";
import {
    GET_PACKAGES, GET_ALL_PACKAGES, DISABLE_PACKAGE, ADD_PACKAGE, UPDATE_PACKAGE, GET_PACKAGE_BY_ID,
    GET_PACKAGES_CUSTOMERS, GET_ALL_BOOKINGS, ADD_REVIEW, GET_PACKAGE_REVIEW_BY_ID, GET_PACKAGE_REVIEW_BY_USER_ID,
    DELETE_REVIEW_BY_ID, UPDATE_REVIEW, GET_ALL_PACKAGES_REVIEWS, ACTIVATE_REVIEW, DEACTIVATE_REVIEW, 
    GET_LATEST_HEIGHEST_REVIEWS, ENABLE_PACKAGE, DELETE_PACKAGE
} from "./api";



export async function getPackagesByRole(userRole, filters = {}) {

    let endpoint;

    if (userRole === "agent" || userRole === "consultant") {
        endpoint = GET_ALL_PACKAGES;
    }
    else if (userRole === "customer") {
        endpoint = GET_PACKAGES_CUSTOMERS;
    }
    else {
        endpoint = GET_PACKAGES;
    }

    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            params.append(key, value);
        }
    });

    const queryString = params.toString();

    const url = queryString
        ? `${endpoint}?${queryString}`
        : endpoint;

    return apiRequest(url);
}


export async function getPackages() {
    return apiRequest(GET_PACKAGES);
}

//ADMIN VIEW
export async function getAllPackages() {
    return apiRequest(GET_ALL_PACKAGES);
}


export async function disablePackage(id) {
    return apiRequest(`${DISABLE_PACKAGE}/${id}`, {
        method: 'PATCH',
    })
}

export async function enablePackage(id) {
    return apiRequest(`${ENABLE_PACKAGE}/${id}`, {
        method: 'PATCH',
    })
}

export async function addPackage(formData) {
    return apiRequest(`${ADD_PACKAGE}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: formData,
    })
}

export async function updatePackage(id, formData) {
    return apiRequest(`${UPDATE_PACKAGE}/${id}`, {
        method: "PATCH",
        body: formData
    })
}

export async function removePackage(id){
 return apiRequest(`${DELETE_PACKAGE}/${id}`, {
        method: "DELETE"
       
    })
}

export const getPackageById = async (id) => {
    console.log("getPackageById - ", id)
    return await apiRequest(`${GET_PACKAGE_BY_ID}/${id}`, {
        method: "GET"
    });
};

export const getAllBookings = async () => {
    return await apiRequest(GET_ALL_BOOKINGS);
}

export const addPackageReview = async (reviewData) => {
    return await apiRequest(ADD_REVIEW, {
        method: "POST",
        body: JSON.stringify(reviewData)
    });
};

export const getAllPackageReview = async () => {
    return await apiRequest(GET_ALL_PACKAGES_REVIEWS, {
        method: "GET"
    });
}

export const getPackageReview = async (packageId) => {
    return await apiRequest(`${GET_PACKAGE_REVIEW_BY_ID}/${packageId}`, {
        method: "GET"
    });
}

export const getPackageReviewByUserId = async (packageId, userId) => {
    return await apiRequest(`${GET_PACKAGE_REVIEW_BY_USER_ID}/${packageId}/${userId}`, {
        method: "GET"
    });
}

export const deletePackageReviewId = async (reviewId) => {
    return await apiRequest(`${DELETE_REVIEW_BY_ID}/${reviewId}`, {
        method: "DELETE"
    });
}

export const updatePackageReview = async (id, reviewData) => {
    return await apiRequest(`${UPDATE_REVIEW}/${id}`, {
        method: "PUT",
        body: JSON.stringify(reviewData)
    });
};

export const activatePackageReview = async (reviewID) => {
    return await apiRequest(`${ACTIVATE_REVIEW}/${reviewID}`, {
        method: "PATCH"
    });
}

export const deactivatePackageReview = async (reviewID) => {
    return await apiRequest(`${DEACTIVATE_REVIEW}/${reviewID}`, {
        method: "PATCH"
    });
}

export const getLatestPackagesAndReviews = async () => {
    return await apiRequest(GET_LATEST_HEIGHEST_REVIEWS, {
        method: "GET"
    });
}