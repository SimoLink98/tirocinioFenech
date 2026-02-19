const URL = "https://api.pexels.com/v1";
const auth = "563492ad6f917000010000017f488949f5c24f7cb9fc4ad4069c1050"

const search = async (query, per_page) => {
  const response = await fetch(`${URL}/search?query=${query}&per_page=${per_page}`, {
    headers: {
      Authorization: auth
    }  });

    if (response.ok) {
      const res = await response.json();
      return res.photos;
    } else {
      throw new Error("It is not possible to fetch photos.");;
    }
};

const API = { search };
export default API;