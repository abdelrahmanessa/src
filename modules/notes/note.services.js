import notesmodel from "../../models/notes.models.js";
import mongoose from "mongoose";
export const createnote =async(id,data)=>{
let{title,content}=data;

let notes = await notesmodel.create({userId:id,title,content})
if(notes){
    return ({message:"user added successfully.",notes})
}
else{
    return({message:"there is error when signup"})
}
}

export const updatenotes = async (noteid, userid, data) => {
    let { title, content } = data;

    
    let note = await notesmodel.findById(noteid);

    if (!note) {
        return { message: "Note not found" };
    }

    
    if (note.userId.toString() !== userid) {
        return { message: "You are not the owner" };
    }

    
    note.title = title;
    note.content = content;

    await note.save();

    return {
        message: "updated",
        note
    };
};

export const replacenotes =async(noteid,userid,data)=>{
let{title,content}=data;
let replacednote= await notesmodel.findOneAndReplace({_id:noteid,userId:userid},{title,content},{new:true})
if(replacednote){
    return({message:"replaced",replacednote})
}
else {
        return { message: "Note not allowed" };
    }

}

export const updateAll = async (userid, data) => {

    let { title } = data;

    console.log(userid);
    console.log(title);
    

    let existeddata = await notesmodel.updateMany(
        { userId: new mongoose.Types.ObjectId(userid) },
        { $set: { title } }
    );

    if (existeddata.matchedCount === 0) {
        return { message: "no notes found" };
    }

    return {
        message: "all notes updated",
        existeddata
    };
};

export const deleteNote=async(noteid,userid)=>{
    let note=await notesmodel.findById(noteid)
    if(!note){
    return({message:"no note found"})

    }
    let deletednote = await notesmodel.deleteOne({_id:noteid,userId:userid})
    if(deletednote.deletedCount>0){
        return({message:"deleted",deletednote})
    }
    else{
        return({message:"you are not the owner"})
    }

}

export const getNotesPaginated = async (userid, query) => {

    let page = parseInt(query.page) || 1;
    let limit = parseInt(query.limit) || 5;

    let skip = (page - 1) * limit;

    let notes = await notesmodel.find({ userId: userid })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    return {
        message: "success",
        page,
        limit,
        notes
    };
};
export const getnotebyid=async(noteid,userid)=>{
let getnotebyid =await notesmodel.findOne({_id:noteid,userId:userid})
if(getnotebyid){
    return({message:"note is given correctly",getnotebyid})
}
    return({message:"note not found",})

}
export const getdatanotebycontent=async(notecontent,userid)=>{
let getdatabycontent =await notesmodel.findOne({content:notecontent,userId:userid})
if(getdatabycontent){
    return({message:"note is given correctly by content",getdatabycontent})
}
    return({message:"note not found",})

}
export const allnoteAndpopulate =async(userid)=>{

    let data=await notesmodel.find({ userId:userid })
        .select('title userId createdAt')
        .populate('userId', 'email');
if(data.length>0){
    return({message:"all notes is given correctly",data})
}
    return({message:"note not found",data:[]})
}
export const aggregateNotes = async (userid, title) => {
    let data = await notesmodel.aggregate([
 
    ]);
    return {
        message: "notes retrieved successfully",
        data
    };
};
export const deleteAllNote =async(userid)=>{
    let deleted = await notesmodel.deleteMany({userId:userid})
    if(deleted.acknowledged){
    return({message:"all notes deleted",deleted})
}
    return({message:"note not found",})
}