const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());

const PORT = 5000;

// PUT YOUR RAPIDAPI KEY HERE
const RAPID_API_KEY = "781a05d3f8msh1a1d223f5e19713p197ad0jsnf95fc3abc4d7";
const RAPID_API_HOST = "real-time-amazon-data.p.rapidapi.com";

app.get("/search", async (req, res) => {

    const productName = req.query.name;

    if (!productName) {
        return res.status(400).json({ error: "Product name required" });
    }

    try {

        const response = await axios.get(
            "https://real-time-amazon-data.p.rapidapi.com/search",
            {
                params: {
                    query: productName,
                    country: "IN",
                    sort_by: "RELEVANCE"
                },
                headers: {
                    "X-RapidAPI-Key": RAPID_API_KEY,
                    "X-RapidAPI-Host": RAPID_API_HOST
                }
            }
        );

        const products = response.data.data.products;

        if (!products || products.length === 0) {
            return res.json({ message: "No products found" });
        }

        const p = products[0];

        const result = {
            title: p.product_title,
            image: p.product_photo,
            price: p.product_price,
            rating: p.product_star_rating,
            reviews: p.product_num_ratings,
            amazonLink: p.product_url,
            flipkartLink: `https://www.flipkart.com/search?q=${encodeURIComponent(productName)}`
        };

        res.json(result);

    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "API Error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});