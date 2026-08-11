import axios from "axios";
import { ElMessage, ElLoading } from "element-plus";

const service = axios.create({
  baseURL: "http://localhost:3000/stars",
  timeout: 8000,
  headers: { "Content-Type": "application/json;charset=UTF-8" },
});

let load = null;
service.interceptors.request.use(
  (config) => {
    //成功回调
    load = ElLoading.service({
      text: "the data is loading",
    });
    return config;
  },
  (error) => {
    //失败回调
    return Promise.reject(error);
  },
);
service.interceptors.response.use(
  (response) => {
    setTimeout(() => {
      ElMessage({ message: "加载成功", type: "success" });
      load.close();
    }, 1000);
    return response;
  },
  (error) => {
    ElMessage({ message: "加载错误", type: "error" });
    return Promise.reject(error);
  },
);
export const get = (config) => {
  return service({
    ...config,
    method: "get",
  });
};
export const post = (config) => {
  return service({
    ...config,
    method: "post",
    data: config.data,
  });
};
export default service;
