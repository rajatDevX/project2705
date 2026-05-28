const express=require('express');
const app =express();//server ka ek instance create karna

app.use(express.json());

module.exports=app;