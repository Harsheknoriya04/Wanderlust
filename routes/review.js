const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsyn.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isloggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require ("../controllers/review.js");



router.post("/" , validateReview , isloggedIn,wrapAsync (reviewController.createReview));

/// delete route
  router.delete("/:reviewId", isloggedIn , isReviewAuthor , wrapAsync(reviewController.destroyReview));


module.exports =router;