let mongoose = require("mongoose");
async function mongoose_data() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("connect to db successfully");
}
module.exports = mongoose_data;
