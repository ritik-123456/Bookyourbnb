const Listing=require("../models/listing.js");

module.exports.index=async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("index.ejs",{allListings});
};

module.exports.renderNewForm=(req,res)=>{
    console.log(req.user);
    res.render("new.ejs");
};

module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id).populate(
        {path: "reviews",
         populate:{
            path:"author",
         },
        })
        .populate("owner");
    if(!listing){
        req.flash("error","listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("show.ejs",{listing});
};

module.exports.createListing=async(req,res,next)=>{
    // const{title,description,price,country,location}=req.body;
    // const newlisting={title,description,price,country,location};
    // console.log(newlisting);
    // Listing.insertOne(newlisting);
    // res.redirect("/listings");
    // await newlisting.save();
    let url=req.file.path;
    let filename=req.file.filename;

    const newListing=new Listing(req.body.listing); 
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    await newListing.save();
    req.flash("success","new listing created!");//success is key and the values id new listing created....
    res.redirect("/listings");
};

module.exports.renderEditForm=async(req,res)=>{   //is LoggedIn check whether user is logged in or not and isOwner checks whether the cards belong to the user or not..
    let{id}=req.params;
    const listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("edit.ejs",{listing,originalImageUrl});
};

module.exports.updateListing=async(req,res)=>{
    
    let{id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(typeof req.file!=="undefined"){  //if file hasbeen uploaded
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
    }

    req.flash("success","listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing=async(req,res)=>{
    let{id}=req.params;
    let deletedlisitng=await Listing.findByIdAndDelete(id);
    console.log(deletedlisitng);
    req.flash("success","listing Deleted!");
    res.redirect("/listings");
}

