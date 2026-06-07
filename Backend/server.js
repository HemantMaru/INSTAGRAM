let dotenv = require("dotenv").config();
let app = require("./src/app");
let mongoose_data = require("./src/config/database");
mongoose_data();
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
