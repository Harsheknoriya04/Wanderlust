const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("./schema.js");

module.exports.isloggedIn = (req ,res,next) => {
  if(!req.isAuthenticated()) {
    req.session.redirectUrl = req.orginalUrl;
    req.flash("error", "you must be logged in to create listing");
    return res.redirect("/login"); // Added 'return' and changed to /login
  }
  next();
};

module.exports.saveRedirectUrl = (req,res,next) => {
  if(req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};


module.exports.isOwner = async(req,res,next) => {
  let { id } = req.params;
      
      // 1. Fetch the listing and populate the owner
      let listing = await Listing.findById(id).populate("owner");
  
      // 2. Check if listing exists (Safety Check)
      if (!listing) {
          req.flash("error", "Listing you requested for does not exist!");
          return res.redirect("/listings");
      }
  
      // 3. Authorization Check (Note the capital 'U' in currUser)
      if (!listing.owner._id.equals(res.locals.currUser._id)) {
          req.flash("error", "You are not a owner of this listing");
          return res.redirect(`/listings/${id}`);
      }
      next();
};

module.exports.validateReview = (req,res,next) => {
  let {error} = reviewSchema.validate(req.body);
  
  if(error) {
    let errmsg = error.details.map((el) => el.message).join(",");

    throw new ExpressError (404 , errmsg);
  } else {
    next();
  }
};

module.exports.isReviewAuthor = async(req,res,next) => {
  let { id ,reviewId } = req.params;
      
      // 1. Fetch the listing and populate the owner
      let review = await Review.findById(reviewId);
  
      // 2. Check if listing exists (Safety Check)
    
  
      // 3. Authorization Check (Note the capital 'U' in currUser)
      if (!review.author.equals(res.locals.currUser._id)) {
          req.flash("error", "You are not a author of this Review");
          return res.redirect(`/listings/${id}`);
      }
      next();
};
