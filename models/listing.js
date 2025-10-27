const mongoose = require("mongoose");
const { Schema, model, models } = mongoose;
const Review=require("./review.js")

const defaultImage =
  "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60";

const listingSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    image: {
      url:String,
      filename:String,
    },
    price: Number,
    location: String,
    country: String,
    reviews:[
      {
        type:Schema.Types.ObjectId,
        ref:"Review"
      }
    ],
    owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
    },
    // category:{
    //   type:string,
    //   enum:["mountains","arctic","farms","deserts"],
    // }
});

listingSchema.post("findOneAndDelete", async function (deletedListing) {
  if (deletedListing) {
    await Review.deleteMany({
      _id: { $in: deletedListing.reviews },
    });
  }
});

const Listing = models.Listing || model("Listing", listingSchema);
module.exports = Listing;