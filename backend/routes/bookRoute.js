const express= require("express");
const {takebookbyuser,userbook, allbooks,createbook} = require("../controller/bookController");
const { authenticateToken } = require("../middleware/auth");

const router=express.Router();
router.post('/take', authenticateToken, takebookbyuser);
router.post('/createbook',createbook);
router.get("/userbook",authenticateToken,userbook);
router.get("/allBooks",allbooks)


module.exports = router;