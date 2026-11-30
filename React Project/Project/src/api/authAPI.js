import { apiRequest } from "./apiClient";
import { SIGNUP_URL, LOGIN_URL, USER_PROFILE, USER_PROFILE_UPDATE, USER_PASSWORD_UPDATE, GET_ALL_USERS, GET_ALL_CONSULTANTS, GET_ALL_CUSTOMERS, GET_DEACTIVATED_USERS, ACTIVATE_USER, DEACTIVATE_USER } from "./api";

export async function signUpUser(params) {
    console.log("I am signup user")
    return apiRequest(SIGNUP_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
    });
}

export async function userLogin(params) {
    const formData = new URLSearchParams();

    formData.append("username", params.username);
    formData.append("password", params.password);



    return apiRequest(LOGIN_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
    });
}
export async function getUserProfile(id) {
    return apiRequest(`${USER_PROFILE}/${id}`)
}
export async function updateUserProfile(id, params) {
    return apiRequest(`${USER_PROFILE_UPDATE}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
    })
}

export async function changeUserPassword(id, params) {
    return apiRequest(`${USER_PASSWORD_UPDATE}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
    })
}

export async function getAllUsers() {
    return apiRequest(GET_ALL_USERS)
}

export async function getAllCustomers() {
    return apiRequest(GET_ALL_CUSTOMERS)
}

export async function getAllConsultants() {
    return apiRequest(GET_ALL_CONSULTANTS)
}

export async function getAllRestrictedUsers() {
    return apiRequest(GET_DEACTIVATED_USERS)
}

export async function updateUserStatus(id, status) {
    let params = { "active": status }
    let url = "";
    if (status) {
        url = `${ACTIVATE_USER}/${id}`;
    } else {
        url = `${DEACTIVATE_USER}/${id}`;
    }
    return apiRequest(url, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(params)
    })

}