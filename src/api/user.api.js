// const token = localStorage.getItem("token");
// import { Axios, backendConfig } from "../constants/mainContent";
import { Axios, backendConfig } from '../constants/mainContent';

const origin = backendConfig?.base;
export const userLogin = async (payload) => {
  try {
    const response = await Axios.post(`${origin}/auth/login`, payload);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const userRegister = async (payload) => {
  try {
    const response = await Axios.post(`${origin}/auth/register`, payload);
    return response.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};
export const franchiseRegister = async (payload) => {
  try {
    const response = await Axios.post(
      `${origin}/franchisee/registration`,
      payload
    );
    return response;
  } catch (error) {
    // console.log(error);
    return error.response
  }
};

export const verifyOtp = async (payload) => {
  try {
    const response = await Axios.post(`${origin}/auth/verify-otp`, payload);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
export const getProfile = async () => {
  try {
    const response = await Axios.get(`${origin}/user/getProfile`);
    return response;
  } catch (error) {
    console.log(error);
  }
};
export const getAllProducts = async () => {
  try {
    const response = await Axios.get(`${origin}/products/all-products`);
    return response;
  } catch (error) {
    console.log(error);
  }
};
export const getSingleProductDetails = async (id) => {
  try {
    const response = await Axios.get(`${origin}/products/productbyId/${id}`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const addtoCart = async (payload) => {
  try {
    const response = await Axios.post(`${origin}/cart/addToCart`, payload);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const removeToProducts = async (data) => {
  try {
    const response = await Axios.post(`${origin}/cart/remove`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getCarts = async (userId) => {
  try {
    const response = await Axios.get(`${origin}/cart/getCarts/${userId}`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const removeCartItem = async (data) => {
  try {
    const response = await Axios.post(`${origin}/cart/cart-item`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

// export const placeOrder = async (data) => {
//   try {
//     const response = await Axios.post(`${origin}/order/place-order`, data);
//     return response;
//   } catch (error) {
//     console.log(error);
//   }
// };

export const PlaceOrder = async (data) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("No token found in localStorage");
    }

    const response = await Axios.post(`${origin}/order/place-order`, data);

    return response.data;
  } catch (error) {
    console.error("Order API Error:", error);
    throw error;
  }
};

export const verifyPayment = async (paymentData) => {
  try {
    const response = await Axios.post(
      `${origin}/order/verify-payment`,
      paymentData
    );
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getOrders = async (userId) => {
  try {
    const response = await Axios.get(`${origin}/order/user/${userId}`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const addAddress = async (data) => {
  try {
    const response = await Axios.post(`${origin}/user/address/add`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getAddress = async (userId) => {
  try {
    const response = await Axios.get(`${origin}/user/addresses/${userId}`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const deteleAddress = async (addressId) => {
  try {
    const response = await Axios.delete(
      `${origin}/user/address/delete/${addressId}`
    );
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateAddress = async (addressId, data) => {
  try {
    const response = await Axios.put(
      `${origin}/user/address/update/${addressId}`,
      data,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getDashboradData = async () => {
  try {
    const response = await Axios.get(`${origin}/user/dashboard`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const requestWithdrawal = async (data) => {
  try {
    const response = await Axios.post(
      `${origin}/user/withdrawal-request`,
      data
    );
    return response;
  } catch (error) {
    console.log(error);
  }
};
// export const PlaceOrder = async (data) => {
//   try {
//     console.log("Sending Order Payload:", data);
//     const response = await Axios.post(`${origin}/order/place-order`, data, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Order API Error:", error);
//     throw error;
//   }
// }

export const getUserOrders = async () => {
  try {
    const response = await Axios.get(`${origin}/order/my-orders`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getAllLeftTeams = async () => {
  try {
    const response = await Axios.get(`${origin}/user/get-left-team`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getAllRightTeams = async () => {
  try {
    const response = await Axios.get(`${origin}/user/get-right-team`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getDirectTeams = async () => {
  try {
    const response = await Axios.get(`${origin}/user/get-direct-team`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

// export async function TransferMoneyToUser(payload) {
//   const response = await Axios.post(`${apiUrl}/update-wallet`, payload);
//   return response?.data;
// }

export const TransferMoneyToUser = async (data) => {
  try {
    const response = await Axios.post(`${origin}/user/update-wallet`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};
export const getUserfundTransferHistory = async () => {
  try {
    const response = await Axios.get(`${origin}/user/get-transaction-history`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getBankDetail = async () => {
  try {
    const response = await Axios.get(`${origin}/user/bank-details`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const FundRequestFromUser = async (data) => {
  try {
    const response = await Axios.post(`${origin}/user/fund-request`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const FundConverter = async (data) => {
  try {
    const response = await Axios.post(`${origin}/user/fund-convert`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getWalletsAmount = async () => {
  try {
    const response = await Axios.get(`${origin}/user/get-wallet`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const fundConvertHistory = async () => {
  try {
    const response = await Axios.get(`${origin}/user/conversion-history`);
    return response;
  } catch (error) {
    console.log(error);
  }
};
export const getFundRequestHistory = async () => {
  try {
    const response = await Axios.get(`${origin}/user/fund-request-history`);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const UserKycdetails = async (data) => {
  try {
    const response = await Axios.post(`${origin}/user/add-kyc`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};
