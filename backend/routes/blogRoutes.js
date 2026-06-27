const router = require("express").Router();

const Blog = require("../models/Blog");


// CREATE BLOG

router.post("/", async(req,res)=>{

    try{

        const blog = await Blog.create(req.body);

        res.json(blog);

    }
    catch(error){

        res.json(error);

    }

});



// GET ALL BLOGS

router.get("/", async(req,res)=>{

    const blogs = await Blog.find();

    res.json(blogs);

});



// UPDATE BLOG

router.put("/:id", async(req,res)=>{

    const blog = await Blog.findByIdAndUpdate(

        req.params.id,

        req.body,

        {new:true}

    );


    res.json(blog);

});



// DELETE BLOG

router.delete("/:id", async(req,res)=>{


    await Blog.findByIdAndDelete(req.params.id);


    res.json("Blog deleted");


});



module.exports = router;