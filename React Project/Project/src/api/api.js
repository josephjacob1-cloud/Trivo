export const BASE_URL ="http://127.0.0.1:8000/";

export const BASE_JSON_URL = "http://localhost:3000"


// USER

export const LOGIN_URL=`/auth/login`
export const SIGNUP_URL=`/auth/signup`
export const USER_PROFILE=`/auth/getUser`
export const USER_PROFILE_UPDATE = `/auth/updateUser`
export const USER_PASSWORD_UPDATE = `/auth/changeUserPassword`


export const GET_ALL_USERS = `/agent/getAllUsers`
export const GET_ALL_CUSTOMERS= `/agent/getAllCustomers`
export const GET_ALL_CONSULTANTS = `/agent/getAllConsultant`
export const GET_DEACTIVATED_USERS = `/agent/getDeactivatedUsers`

export const ACTIVATE_USER = `/agent/activateUser`
export const DEACTIVATE_USER = `/agent/deactivateUser` 

// PACKAGES

//CUSTOMER VIEW
export const GET_PACKAGES = `/packages/public` // only active pages without log in
export const GET_PACKAGES_CUSTOMERS=`/customer/viewCustomerPackagesDetail`;
export const GET_PACKAGE_BY_ID=`/customer/viewCustomerPackagesDetailById`;

export const ADD_REVIEW = `/customer/addReview`

export const GET_ALL_PACKAGES_REVIEWS=`/customer/allReviews`
export const GET_PACKAGE_REVIEW_BY_ID = `/customer/getReviewByPackageID`
export const GET_PACKAGE_REVIEW_BY_USER_ID = `/customer/getReviewByPackageAndUserID`
export const DELETE_REVIEW_BY_ID = `/customer/deleteReview`
export const UPDATE_REVIEW = `/customer/updateReview`
export const DELETE_PACKAGE = `/packages/deletePackage`

export const ACTIVATE_REVIEW = `/customer/activateReview`
export const DEACTIVATE_REVIEW = `/customer/deactivateReview`

export const GET_LATEST_HEIGHEST_REVIEWS = `/customer/getLatestPackagesAndReviews
`







//Admin view show all
export const GET_ALL_PACKAGES=`/packages/getPackages`;

export const DISABLE_PACKAGE=`/packages/disablePackage`;
export const ENABLE_PACKAGE=`/packages/enablePackage`;
export const ADD_PACKAGE = `/packages/addPackage`;
export const UPDATE_PACKAGE = `/packages/updatePackage`;




export const BOOK_PACKAGE = `/customer/bookPackage`;
export const GET_CUSTOMER_BOOKINGS = `/customer/getMyBooking`
export const GET_MY_BOOKING_BY_ID = `/customer/getMyBookingById`
export const CANCEL_BOOKING_BY_ID = `/customer/cancelBooking`
export const BLOCK_BOOKING_BY_ID = `/customer/blockBooking`
export const UNBLOCK_BOOKING_BY_ID = `/customer/unblockBooking`

export const SUBMIT_CONTACT = `/customer/contactUs`


// CONSULTANT



// AGENT

export const GET_ALL_BOOKINGS = `/agent/getAllBooking`

export const GET_ENQUIRIES = `/customer/getenquiries`
export const GET_ENQUIRIES_ID = `/customer/getEnquiriesByID`
export const UPDATE_ENQUIRIES_ACTION = `/customer/updateEnquiry`


// DESTINATION

export const DESTINATION_CATEGORY = `/destination/viewDestinationCategories`;     //"http://localhost:3000/destinationCategories" //"destination/viewDestinationCategories"
export const ADD_DESTINATION = `/destination/addDestination`;
export const GET_DESTINATION = `/destination/getDestination`;
export const DISABLE_DESTINATION = `/destination/disableDestination`;
export const ENABLE_DESTINATION = `/destination/enableDestination`;
export const UPDATE_DESTINATION = `/destination/updateDestination`;


export const GET_DESTINATION_IMAGES_ID = `/destination/viewDestinationImages`;
export const ADD_DESTINATION_IMAGES = `/destination/addDestinationImage`;
export const UPDATE_DESTINATION_IMAGES= `/destination/updateDestinationImage`;
export const DELETE_DESTINATION_IMAGES = `/destination/deleteDestinationImage`;