//[SECTION] Activity: Dependencies and Modules
const express = require("express");
const workoutController = require("../controllers/workout");
const auth = require("../auth");

const {verify, verifyAdmin} = auth;

//[SECTION] Activity: Routing Component
const router = express.Router();

router.post("/addWorkout", verify, workoutController.addWorkout);
router.get("/getMyWorkouts", verify, workoutController.getMyWorkouts);
router.put("/updateWorkout/:id", verify, workoutController.updateWorkout);
router.delete("/deleteWorkout/:id", verify, workoutController.deleteWorkout);
router.patch("/completeWorkoutStatus/:id", verify, workoutController.completeWorkoutStatus);


//[SECTION] Activity: Export Route System
// Allows us to export the "router" object that will be accessed in our "index.js" file
module.exports = router;