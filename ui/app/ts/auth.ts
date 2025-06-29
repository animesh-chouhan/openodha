import axios from "axios";
import { getCookie } from "./utils";

export async function isAuthenticated() {
  try {
    const response = await axios.get("/auth/is-authenticated");
    // console.log(response.data);
    if (response.data.is_authenticated) {
      return true;
    } else {
      return false;
    }
  } catch (errors) {
    console.error(errors);
    return false;
  }
}

export async function getCurrentUser() {
  let user_id = getCookie("user_id");
  try {
    const response = await axios.get(`/auth/users/${user_id}`);
    // console.log(response.data);
    return response.data;
  } catch (errors) {
    console.error(errors);
    return false;
  }
}

export async function logout() {
  try {
    const response = await axios.post(`/auth/logout`);
    console.log(response.data);
    return response.data;
  } catch (errors) {
    console.error(errors);
    return false;
  }
}
