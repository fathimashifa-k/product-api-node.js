const dotenv = require('dotenv');
const express = require('express');

dotenv.config({path:'./config/config.env'});

const app = express();
app.use(express.json());

const products=require('./routes/productRoute');
app.use('/api/products',products);

const PORT=process.env.PORT || 9000;

app.listen(PORT,() =>{
    console.log(`Server is running on ${process.env.NODE_ENV} in port: ${PORT}`);
})