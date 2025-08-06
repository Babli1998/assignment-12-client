import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `https://server-tour.vercel.app`
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;



//thik double
// import axios from "axios";

// const axiosInstance = axios.create({
//     baseURL: `https://server-tour.vercel.app`
// })

// const useAxios = () => {
//     return axiosInstance;
// };

// export default useAxios;