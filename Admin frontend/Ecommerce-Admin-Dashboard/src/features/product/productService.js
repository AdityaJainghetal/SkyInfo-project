// import axios from "axios";
// import { base_url } from "../../utils/base_url";
// import { config } from "../../utils/config";

// const getProducts = async ()=>{
//     const response = await axios.get(`${base_url}product`)
    
//     return response.data
// }

// const createProduct = async (product)=>{
//     const response = await axios.post(`${base_url}product/create`,product,config)
//     return response.data
// }

// const updateProduct = async (data) => {
//     const { productData, id } = data;
//     const response = await axios.put(`${base_url}productupdate/${id}`, productData, config);
//     return response.data;
// };



// const deleteProduct = async (id)=>{
//     const response = await axios.delete(`${base_url}product/${id}`,config)
//     return response.data
// }


// const productService = {getProducts,createProduct,deleteProduct,updateProduct}

// export default productService




import axios from "axios";
import { base_url } from "../../utils/base_url";
import { config } from "../../utils/config";

const getProducts = async () => {
  const response = await axios.get(`${base_url}product`);
  return response.data;
};

const createProduct = async (product) => {
  const response = await axios.post(`${base_url}product/create`, product, config);
  return response.data;
};

const getAProduct = async (id) => {
  const response = await axios.get(`${base_url}product/getaproduct/${id}`);
  return response.data;
};

const updateProduct = async (id, product) => {
  const response = await axios.put(`${base_url}productupdate/${id}`, product, config);
  return response.data;
};

const deleteProduct = async (id) => {
  const response = await axios.delete(`${base_url}product/${id}`, config);
  return response.data;
};

const productService = { getProducts, createProduct, deleteProduct, updateProduct,getAProduct };

export default productService;