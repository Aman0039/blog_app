const mongoose = require("mongoose");

const dbConnect = async () => {
   try {
      await mongoose.connect("mongodb://127.0.0.1:27017/blog-app");
      console.log("DB is Connected")
   } catch (error) {
      console.log("Something went wrong!", error);
   }
}

module.exports = dbConnect;
