
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    bio:{
        type:String,
        default:"Full Stack Developer 💻"
    },

    profilePic:{
        type:String,

        default:
        "https://i.pravatar.cc/150?img=12"
    },

    followers:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],

    following:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ]

},
{
    timestamps:true
});

module.exports =
mongoose.model("User", userSchema);

