const mongoose = require("mongoose");
const Schema = mongoose.Schema;
// Change this line:
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema ({
    email: {
        type: String,
        required: true,
    }
});

// If the import above is an object, this will now point to the function
userSchema.plugin(passportLocalMongoose.default || passportLocalMongoose);

module.exports = mongoose.model('User' , userSchema);