import { clearUserData, getUserData } from "../util/user.js";

const host = "http://localhost:3030";

async function request(method, url, data) {
  const option = {
    method,
    headers: {},
  };

  if (data) {
    option.headers["Content-Type"] = "applicaiton/json";
    option.body = JSON.stringify(data);
  }
  const userData = getUserData();
  if (userData) {
    option.headers[`X-Authorization`] = userData.accessToken;
  }

  try {
    const res = await fetch(`${host}${url}`, option);

    if (!res.ok) {
      const error = await res.json();
      if (res.status === 403 && error.message === `Invalid access token`) {
        clearUserData();
      }
      throw new Error(error.message);
    }

    if (res.status === 204) {
      return res;
    } else {
      return res.json();
    }
  } catch (err) {
    alert(err.message);
    throw err;
  }
}

export const get = (url) => request("GET", url);
export const post = (url, data) => request("POST", url, data);
export const put = (url, data) => request("PUT", url, data);
export const del = (url) => request("DELETE", url);
