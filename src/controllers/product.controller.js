const Product = require("../models/product.model");

// Create Product
const createProduct = async (req, res) => {

    try {
        const { name, price, description } = req.body;

        if (
            !name ||
            typeof name !== "string" ||
            typeof price !== "number" ||
            price <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid name and positive numeric price are required"
            });
        }

        const product = await Product.create({
            name,
            price,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Products 
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();

        return res.status(200).json({
            success: true,
            data: products
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Product By ID
const getProductById = async (req, res) => {

    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Product
const updateProduct = async (req, res) => {

    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        const { name, price, description } = req.body;

        if (
            (name !== undefined &&
                (typeof name !== "string" || !name.trim())) ||
            (price !== undefined &&
                (typeof price !== "number" || price <= 0))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid product name or price"
            });
        }

        await product.update({ name, price, description });

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        await product.destroy();

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports={
   createProduct,
   getAllProducts,
   getProductById,
   updateProduct,
   deleteProduct
}