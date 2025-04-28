import React, { useEffect, useState } from "react";
import "react-widgets/styles.css";
import CustomInput from "../Component/CustomInput";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Select } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { getBrands } from "../features/brand/brandSlice";
import { getProductCategory } from "../features/pcategory/pcategorySlice";
import { getColors } from "../features/color/colorSlice";
import Dropzone from "react-dropzone";
import { delImg, uploadImg } from "../features/upload/uploadSlice";
import { RxCross2 } from "react-icons/rx";
import {
  createProduct,
  updateProduct,
  getAProduct,
  resetState,
} from "../features/product/productSlice";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

// Validation schema
let userSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  price: Yup.number().required("Price is required"),
  brand: Yup.string().required("Brand is required"),
  category: Yup.string().required("Category is required"),
  tags: Yup.string().required("Tag is required"),
  color: Yup.array().min(1, "Pick at least one color").required("Color is required"),
  quantity: Yup.number().required("Quantity is required"),
});

const EditProduct = () => {
  const { id } = useParams();  // Get the product ID from URL
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [color, setColor] = useState([]);  // Holds the selected colors
  const [images, setImages] = useState([]); // Holds the uploaded images

  
  // Redux state selectors
  const brandState = useSelector((state) => state.brand.brands);
  const categoryState = useSelector((state) => state.pCategory.pCategories);
  const colorState = useSelector((state) => state.color.colors);
  const productState = useSelector((state) => state.product.singleProduct);
  const imgState = useSelector((state) => state.upload.images);
  const { isSuccess, isError, isLoading, updatedProduct } = useSelector(
    (state) => state.product
  );
  console.log(productState);
  useEffect(() => {
    dispatch(getBrands()); // Fetch brands
    dispatch(getProductCategory()); // Fetch product categories
    dispatch(getColors()); // Fetch colors
    if (id) {
      dispatch(getAProduct(id)); // Fetch product details if id exists
    }
  }, [dispatch, id]);

  // Options for colors in the Select component
  const coloropt = colorState.map((i) => ({
    label: i.title,
    value: i._id,
  }));

  // Formik form setup
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      price: "",
      brand: "",
      category: "",
      tags: "",
      color: [],
      quantity: "",
      images: [],
    },
    validationSchema: userSchema,
    enableReinitialize: true,  // Enables re-initialization when product data changes
    onSubmit: (values) => {
      const payload = {
        ...values,
        images: imgState || [], // Ensure images are passed along
      };

      if (id) {
        dispatch(updateProduct({ id, productData: payload })); // Update product
        toast.success("Product updated successfully!");
      } else {
        dispatch(createProduct(payload)); // Create new product
        toast.success("Product created successfully!");
      }

      formik.resetForm();
      setColor([]);  // Reset the color selection
      setTimeout(() => {
        dispatch(resetState()); // Reset redux state after operation
        navigate("/admin/list-product"); // Redirect to product list page
      }, 2000);
    },
  });

  // Populate form on edit
  useEffect(() => {
    if (productState && id) {
      formik.setValues({
        title: productState.title || "",
        description: productState.description || "",
        price: productState.price || "",
        brand: productState.brand || "",
        category: productState.category || "",
        tags: productState.tags || "",
        color: productState.color || [],
        quantity: productState.quantity || "",
        images: productState.images || [],
      });

      setColor(productState.color || []);  // Set selected colors for editing
    }
  }, [productState, id]);

  const handleColors = (e) => {
    setColor(e);
    formik.setFieldValue("color", e);  // Update color field value in formik
  };

  return (
    <div>
      <h3 className="mb-4 text-2xl font-semibold">{id ? "Edit Product" : "Add Product"}</h3>
      <form onSubmit={formik.handleSubmit}>
        <CustomInput
          type="text"
          placeholder="Enter Product title"
          name="title"
          onCh={formik.handleChange("title")}
          val={formik.values.title}
        />
        <div className="text-red-500 mt-2">{formik.touched.title && formik.errors.title}</div>

        <ReactQuill
          theme="snow"
          className="mt-3"
          name="description"
          onChange={(val) => formik.setFieldValue("description", val)}
          value={formik.values.description}
        />
        <div className="text-red-500 mt-2">
          {formik.touched.description && formik.errors.description}
        </div>

        <CustomInput
          type="number"
          placeholder="Enter Product Price "
          name="price"
          onCh={formik.handleChange("price")}
          val={formik.values.price}
        />
        <div className="text-red-500 mt-2">{formik.touched.price && formik.errors.price}</div>

        {/* Brand selection */}
        <select
          className="w-full py-3 text-xl outline-none border rounded-xl px-5 mt-5"
          name="brand"
          onChange={formik.handleChange("brand")}
          value={formik.values.brand}
        >
          <option>Select a brand</option>
          {brandState.map((item, j) => (
            <option key={j} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
        <div className="text-red-500 mt-2">{formik.touched.brand && formik.errors.brand}</div>

        {/* Category selection */}
        <select
          className="w-full py-3 text-xl outline-none border rounded-xl px-5 mt-5"
          name="category"
          onChange={formik.handleChange("category")}
          value={formik.values.category}
        >
          <option>Select a Category</option>
          {categoryState.map((item, j) => (
            <option key={j} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
        <div className="text-red-500 mt-2">{formik.touched.category && formik.errors.category}</div>

        {/* Tags selection */}
        <select
          className="w-full py-3 text-xl outline-none border rounded-xl px-5 mt-5"
          name="tags"
          onChange={formik.handleChange("tags")}
          value={formik.values.tags}
        >
          <option disabled>Select a Tag</option>
          <option value="featured">Featured</option>
          <option value="popular">Popular</option>
          <option value="special">Special</option>
        </select>
        <div className="text-red-500 mt-2">{formik.touched.tags && formik.errors.tags}</div>

        {/* Color selection */}
        <Select
          mode="multiple"
          allowClear
          className="w-full mt-4"
          placeholder="Select colors"
          value={formik.values.color}
          onChange={handleColors}
          options={coloropt}
        />
        <div className="text-red-500 mt-2">{formik.touched.color && formik.errors.color}</div>

        {/* Quantity input */}
        <CustomInput
          type="number"
          placeholder="Enter Quantity"
          name="quantity"
          onCh={formik.handleChange("quantity")}
          val={formik.values.quantity}
        />
        <div className="text-red-500 mt-2">{formik.touched.quantity && formik.errors.quantity}</div>

        {/* Image upload */}
        <div className="bg-white border py-10 text-center mt-6">
          <Dropzone onDrop={(acceptedFiles) => dispatch(uploadImg(acceptedFiles))}>
            {({ getRootProps, getInputProps }) => (
              <section>
                <div {...getRootProps()}>
                  <input {...getInputProps()} />
                  <p>Drag & drop some files here, or click to select</p>
                </div>
              </section>
            )}
          </Dropzone>
        </div>

        {/* Display uploaded images */}
        <div className="flex gap-2 mt-5 flex-wrap">
          {imgState?.length > 0 ? (
            imgState.map((img, index) => (
              <div key={index} className="relative">
                <img src={img.url || img} alt={`img-${index}`} className="w-[200px] h-[200px]" />
                <button
                  type="button"
                  onClick={() => dispatch(delImg(img.public_id))}
                  className="absolute top-2 right-2 text-white text-xl"
                >
                  <RxCross2 />
                </button>
              </div>
            ))
          ) : (
            <p>No images uploaded yet</p>
          )}
        </div>

        <button className="border rounded-xl my-5 px-4 py-2 bg-green-400" type="submit">
          {id ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
