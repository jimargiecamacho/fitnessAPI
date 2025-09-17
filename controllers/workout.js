//[SECTION] Activity: Dependencies and Modules
const Workout = require("../models/Workout");
const { errorHandler } = require('../errorHandler');


// Add Workout
module.exports.addWorkout = (req, res) => {
  let newWorkout = new Workout({
    name: req.body.name,
    duration: req.body.duration,
    userId: req.user.id  // attach workout to the logged-in user
  });

  newWorkout.save()
    .then(savedWorkout => res.status(201).send(savedWorkout))
    .catch(saveErr => {
      console.error("Error in saving the workout: ", saveErr);
      return res.status(500).send({ error: 'Failed to save the workout' });
    });
};

// Get all workouts of logged-in user
module.exports.getMyWorkouts = (req, res) => {
  Workout.find({ userId: req.user.id })
    .then(workouts => {
      if (workouts.length > 0) {
        return res.status(200).send({ workouts });
      } else {
        return res.status(200).send({ message: 'No workouts found.' });
      }
    })
    .catch(err => res.status(500).send({ error: 'Error finding workouts.' }));
};



// Update workout (retain id param, 200 check first)
module.exports.updateWorkout = (req, res) => {
  let workoutUpdates = {
    name: req.body.name,
    duration: req.body.duration,
  };

  Workout.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    workoutUpdates,
    { new: true, runValidators: true }
  )
    .then(updatedWorkout => {
      if (updatedWorkout) {
        // ✅ success case first
        return res.status(200).send({
          message: 'Workout updated successfully',
          updatedWorkout
        });
      }
      // ❌ if no document found
      return res.status(200).send({ error: 'Workout not found or not authorized' });
    })
    .catch(err => {
      console.error("Error in updating a Workout: ", err);
      return res.status(500).send({ error: 'Error in updating a Workout' });
    });
};


// Delete workout (retain id param)
module.exports.deleteWorkout = (req, res) => {
  Workout.deleteOne({ _id: req.params.id, userId: req.user.id })
    .then(deletedResult => {
      if (deletedResult.deletedCount < 1) {
        return res.status(400).send({ error: 'No Workout deleted or not authorized' });
      }
      return res.status(200).send({
        message: 'Workout deleted successfully'
      });
    })
    .catch(err => {
      console.error("Error in deleting a Workout: ", err);
      return res.status(500).send({ error: 'Error in deleting a Workout.' });
    });
};

// Mark workout as completed (retain id param)
module.exports.completeWorkoutStatus = (req, res) => {
  Workout.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { status: "Completed" },
    { new: true }
  )
    .then(completedWorkout => {
      if (!completedWorkout) {
        return res.status(404).send({ error: 'Workout not found or not authorized' });
      }
      return res.status(200).send({
        message: 'Workout marked as completed',
        completedWorkout
      });
    })
    .catch(err => {
      console.error("Error in completing a Workout: ", err);
      return res.status(500).send({ error: 'Error in completing a Workout.' });
    });
};
