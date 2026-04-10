const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsyn.js"); // Matches your filename
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const { isloggedIn, isOwner } = require("../middleware.js"); // Lowercase 'l'
const listingController = require("../controllers/listings.js");
const multer = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({storage})

// Validation middleware (Moved up to prevent initialization error)
const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errmsg);
    } else {
        next();
    }
};

// Routes
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isloggedIn, 
        upload.single("listing[image]"), 
        validateListing, 
        wrapAsync(listingController.createListing)
    );
router.get("/new", isloggedIn, listingController.renderNewForm);


router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put( isloggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing))
.delete(isloggedIn, isOwner, wrapAsync(listingController.destroyListing));




// Line 27: Fixed all capitalization to match your exports
router.get("/:id/edit", isloggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;