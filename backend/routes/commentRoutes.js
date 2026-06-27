const router = require("express").Router();

const Comment = require("../models/Comment");



// ADD COMMENT

router.post("/", async(req,res)=>{


    try{

        const comment = await Comment.create(req.body);

        res.json(comment);

    }
    catch(error){

        res.json(error);

    }


});




// GET COMMENTS BY BLOG ID

router.get("/:id", async(req,res)=>{


    const comments = await Comment.find({

        blogId:req.params.id

    });


    res.json(comments);


});



module.exports = router;