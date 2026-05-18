
import { Router } from "express";
import { createnote,updatenotes,replacenotes,updateAll,deleteNote ,getNotesPaginated,getnotebyid,getdatanotebycontent,allnoteAndpopulate,deleteAllNote} from "./note.services.js";
import { auth } from "../../middleware/auth.js";
const router=Router();


router.post('/notes',auth,async (req,res)=>{

    let notes=await createnote(req.user.userId,req.body)
    res.json(notes);
})

    router.patch('/notes/all',auth,async (req,res)=>{
    let userid=req.user.userId
        let all=await updateAll(userid,req.body)
        res.json(all);
    })

router.patch('/notes/:noteid',auth,async (req,res)=>{
let noteid = req.params.noteid;
let userid=req.user.userId
    let notes=await updatenotes(noteid,userid,req.body)
    res.json(notes);
})

router.put('/notes/replace/:noteid',auth,async (req,res)=>{
let noteid = req.params.noteid;
let userid=req.user.userId
    let newnotes=await replacenotes(noteid,userid,req.body)
    res.json(newnotes);
})
router.delete('/notes/:noteid',auth,async(req,res)=>{
    let noteid=req.params.noteid
let userid=req.user.userId
    let deletednote=await deleteNote(noteid,userid)
    res.json(deletednote)
})
router.get('/notes/paginate-sort',auth, async (req, res) => {
    let userid = req.user.userId;
    let result = await getNotesPaginated(userid,req.query);
    res.json(result);
});
router.get('/notes/note-by-content',auth,async(req,res)=>{
        let notecontent=req.query.content
        console.log(req.query);
    let userid=req.user.userId
let getnote = await getdatanotebycontent(notecontent,userid)
    res.json(getnote)
})
router.get('/notes', auth, async (req, res) => {

    let userid = req.user.userId;
    let notes = await allnoteAndpopulate(userid)
    res.json(notes);
});
router.get('/notes/:noteid',auth,async(req,res)=>{
    let noteid=req.params.noteid
    let userid=req.user.userId
    let result = await getnotebyid(noteid,userid)
    res.json(result)
})
router.get('/notes/aggregate', auth, async (req, res) => {

    let userid = req.user.userId;
    let title = req.query.title;

    let notes = await aggregateNotes(userid, title);

    res.json(notes);
});
router.delete('/notes',auth,async(req,res)=>{
    let userid=req.user.userId

    let delnotes= await deleteAllNote(userid)
    res.json(delnotes)
})

export default router