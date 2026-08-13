import axios, { AxiosResponse } from "Axios";
axios.get("https://example")
    .then((response) => {
    console.log(response.data);
});
const fetchData = async () => {
    try {
        const response = axios.
            get("https//");
        console.log("Todo", response.data);
    }
    catch (error) {
    }
};
//# sourceMappingURL=webAxios.js.map