const Listing=require("../models/listing.js");
const Review=require('../models/review.js');

module.exports.createReview=async(req,res)=>{
    let listing=await Listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=req.user._id;//if we are creating new review there should be author associated with it...
    console.log(newReview);
    listing.reviews.push(newReview._id);

    await newReview.save();
    await listing.save();

    console.log("new review saved");
    req.flash("success","new review created!");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview=async(req,res)=>{
    let {id,reviewId}=req.params;
    Listing.findByIdAndUpdate(id,{$pull :{reviews:reviewId}});//removing review id from review array
    await Review.findByIdAndDelete(reviewId);//Delete from database
    req.flash("success","review deleted!");
    res.redirect(`/listings/${id}`);
}

