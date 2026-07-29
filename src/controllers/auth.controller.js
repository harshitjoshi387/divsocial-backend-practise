const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// REGISTER USER

const register = async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const isUserAlreadyExist = User.findOne({
            where: {
                email
            }
        })

        if (isUserAlreadyExist) {

            return res.status(409).json({
                message: "user already exist please registered"
            })
        }

        const hashedPassword = bcrypt.hash(password, 10)

        const newUser = User.create({
            name,
            email,
            password: hashedPassword
        })

        const token=jwt.sign({
            id:newUser.id
        },process.env.JWT_SECRET,{expiresIn:"7d"})

        return res.status(201).json({
            message:"user register successfully",
            token,
            user:{
                id:newUser.id,
                name:newUser.name,
                email:newUser.email
            
            }
        })

    } catch (e) {
        console.error(e)
        res.status(500).json({
            error:"anything is wrong "
        })

    }





}

module.exports = { register };