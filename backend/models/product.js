const mogoose = require('mongoose');

const productSchema = new mogoose.Schema({
     name: {
          type : String,
          required : true
     },
     price :{
          type : Number,
          required : true
     },
     quantity :{
          type : Number,
          required : true
     },
     description :{
          type : String,
     },
     image : {
          type : String,
     }
})

const Product = mogoose.model('Product', productSchema);
module.exports = Product;