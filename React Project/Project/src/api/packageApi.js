import { apiRequest } from "./apiClient";
import { GET_PACKAGES, GET_ALL_PACKAGES, DISABLE_PACKAGE, ADD_PACKAGE, UPDATE_PACKAGE, GET_PACKAGE_BY_ID, GET_PACKAGES_CUSTOMERS } from "./api";


export async function getPackagesByRole(userRole) {
  if (userRole === "agent" || userRole === "consultant") {
    return apiRequest(GET_ALL_PACKAGES);
  }

  if (userRole === "customer") {
    return apiRequest(GET_PACKAGES_CUSTOMERS);
  }

  // Guest (not logged in)
  return apiRequest(GET_PACKAGES);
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

export async function addPackage(formData){
  return apiRequest(`${ADD_PACKAGE}`,{
    method:"POST",
     headers: {
            "Content-Type": "application/json",
        },
        body: formData,
  })
}

export async function updatePackage(id,formData) {
  return apiRequest(`${UPDATE_PACKAGE}/${id}`,{
    method:"PATCH",     
    body: formData
  })
}

export const getPackageById = async (id) => {
  console.log("getPackageById - ", id)
    return await apiRequest(`${GET_PACKAGE_BY_ID}/${id}`, {
        method: "GET"
    });
};