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

        const token = jwt.sign({
            id: newUser.id
        }, process.env.JWT_SECRET, { expiresIn: "7d" })

        return res.status(201).json({
            message: "user register successfully",
            token,
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email

            }
        })

    } catch (e) {
        console.error(e)
        res.status(500).json({
            error: "anything is wrong "
        })

    }





}
/**
 * login controller
 */

const login = async function loginUser(req, res) {
    try {
        const { email, password } = req.body

        if(!password||!email){
            return res.status(409).json({
                message:'please fill the required fields'
            })
        }

        const user= await user.findOne({
            where:{
                email
            }
            
        })
        if(!user){
            return res.status(401).json({
                message:"email or password is  wrong"
            })
        }
        const isMatch = bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(401).json({
                error:"email or password may be wrong"
            })
        }

        const token= jwt.sign({
            id:user.id


        },process.env.JWT_SECRET,{
            expiresIn:"7d"
        })

        res.json({
            message:"login successfull",
            token,
            user:{id:user.id,name:user.name,email:user.email}
        })
    }
    catch (e) {
        console.error(e)
        return res.status(500).json({
            message:"something is wrong"
        })

    }


}
module.exports = { register,login };