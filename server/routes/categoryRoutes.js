const r=require('express').Router();r.get('/',require('../controllers/productController').categories);module.exports=r;
