const usermodel=require('../model/user.model');
const userservice=require('../services/user.service');
const {validationresult}= require('express-validator');
model.exports.registerUser=async(req,res,next)=>{
    const errors = validationresult(req);
    if(!error.empty()){
        return res.status(400).json({errors: errors.array()});
    }
    const { firstname , lastname , email , password } = req.body;
    const hashedPassword = await userModel.hashPassword(password);

    const user = await userService.createUser({
        firstname,
        lastname,
        email,
        password: hashedPassword
    });

    const token=user.generateAuthtoke();

    res.status(201).json({token,user});
}
