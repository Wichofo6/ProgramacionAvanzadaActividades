var express = require('express');
var router = express.Router();
const Habit = require('../models/Habits');
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express1' });
});
router.get('/habit',async (req, res)=>{
  try{
  const habits = await Habit.find();
  res.json(habits);
  }catch(err){
    res.status(500).json({message:'Error retrieving habits'});
  }
});
router.post('/habits',async (req, res)=>{
  try{
  const{title, description} = req.body;
  const habit = new Habit({title, description});
  await habit.save();
  res.json(habit);
  }catch(err){
    res.status(400).json({message: 'Error creating habit'});
  }
});
router.delete('/habits/:id',async(req, res)=>{
  try{
    await Habit.findByIdAndDelete(req.params.id);
    res.json({message: 'Habit deleted'});
  }catch(err){}
    res.status(500).json({message: 'Habit not found'});
});
router.put('/habits/:id', async(req, res)=>{
  try{
    const {title, description} = req.body;
    const updateHabit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new: true, runValidators: true}
    );
    if(!updateHabit){
      return res.status(404).json({message:'Habit not foud'});
    }
    res.json(updateHabit);
  }catch(err){
    res.status(400).json({message:'Error Updating habit'})
  }
});

module.exports = router;
