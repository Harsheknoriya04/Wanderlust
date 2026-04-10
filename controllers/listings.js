const Listing = require("../models/listing")

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path : "reviews" , populate : {path: "author"},}).populate("owner");

  if (!listing) {
    req.flash("error", "Listing you requested does not exist");
    return res.redirect("/listings");
  }
  console.log(listing);

  res.render("listings/show", { listing });
};

module.exports.createListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  
  // Add this line to save the image to the database
  newListing.image = { url, filename };

  await newListing.save();
  req.flash("success" , "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  
  if (!listing) {
    req.flash("error", "Listing you requested does not exist!");
    return res.redirect("/listings");
  }

  // Define the variable (check the spelling 'original')
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");

  // You MUST pass the variable inside this object:
  res.render("listings/edit.ejs", { listing, originalImageUrl }); 
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    // 1. Update the text fields (title, description, etc.)
    // Note: use lowercase 'listing' to avoid clashing with the 'Listing' Model
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    // 2. If a new file was actually uploaded via the form
    if (typeof req.file !== "undefined") { 
        let url = req.file.path;
        let filename = req.file.filename;
        
        // 3. Manually update the image object
        listing.image = { url, filename };
        await listing.save(); 
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req,res) => {
  let {id} = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
    req.flash("success" , "Listing Deleted !");

  res.redirect("/listings");
};
