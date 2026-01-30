const userModel = require('../model/user.model');
module.exports.createUser=async({
    firstname , lastname , email , password
}) => {
    if(!firstname || !password || !email){
        throw new Error('password name or email missing');
    }
    const user = await userModel.create({
        fullname: {
            firstname,
            lastname
        },
        email,
        password
})
return user;
}