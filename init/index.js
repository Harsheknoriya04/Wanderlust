const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("Connected to DB");
    return initDB(); // Ensure we wait for initDB to finish too
  })
  .then(() => {
    console.log("Database initialized successfully");
    mongoose.connection.close(); // Optional: closes the script automatically
  })
  .catch((err) => {
    console.log("Error during initialization:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  
  // Assigning all listings to 'apnabhai'
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "69d4df98051195d965ef1db0", 
  }));

  await Listing.insertMany(initData.data);
};