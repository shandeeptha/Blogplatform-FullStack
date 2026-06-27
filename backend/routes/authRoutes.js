const router = require("express").Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


// Register

router.post("/register", async(req,res)=>{

    try{

        const {name,email,password}=req.body;


        const exist = await User.findOne({email});

        if(exist){

            return res.json("User already exists");

        }


        const hashPassword = await bcrypt.hash(password,10);


        const user = await User.create({

            name,

            email,

            password:hashPassword

        });


        res.json(user);


    }
    catch(error){

        res.json(error);

    }

});



// Login

router.post("/login", async(req,res)=>{


    const {email,password}=req.body;


    const user = await User.findOne({email});


    if(!user){

        return res.json("User not found");

    }


    const match = await bcrypt.compare(

        password,

        user.password

    );


    if(!match){

        return res.json("Wrong password");

    }



    const token = jwt.sign(

        {id:user._id},

        process.env.JWT_SECRET

    );


    res.json({

        token,

        user

    });


});


module.exports = router;