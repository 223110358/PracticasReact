import moongose from "mongoose";

const UserSchema = moongose.Schema({
    email: {
        type:String,
        unique:true,
    },
    firstname:String,
    lastname:String,
    password:String,
    avatar:String,
});

export const User = moongose.model("User", UserSchema)