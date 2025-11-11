import axios from "axios";
import { data } from "react-router-dom";

const CommonApi = async (method, url, reqBody) => {
  let configObj = {
    url: url,
    method: method,
    data: reqBody,
  };
  return await axios(configObj)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });
};

export default CommonApi;
