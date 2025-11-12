import { invokeApi } from "../components/Utils/InvokeApi";

export const HandleLogin = async (data) => {
  const requestObj = {
    path: "api/auth/login",
    method: "POST",
    headers: {
      Accept: "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    postData: data,
  };
  return invokeApi(requestObj);
};
