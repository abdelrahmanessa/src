
import mongoose from "mongoose";

const notesshcema=mongoose.Schema({
   title: {
    type: String,
    required: true,

    validate: {
        validator: function(value) {
            return value !== value.toUpperCase()
        },

        message: "Title must not be entirely uppercase"
    }
},
     content:{
        type:String,
        required:true,
    },
     userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },  
},{timestamps:true})
const notesmodel=mongoose.model('note',notesshcema)
export default notesmodel