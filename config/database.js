const mongoose = require('mongoose');
require('dotenv').config();

/*mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=> {
    console.log('Database connected');
}).catch((err)=>{
    console.log('Error Connecting to database');
    console.log(err);
});*/
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((err) => {
    console.error('Error Connecting to database', err);
  });

module.exports = mongoose;