// function logger(req,res,next){
//     console.log(`${req.method} ${req.url}`);
//     next();
// }

// app.use(logger);
// app.use(express.json());

// // middleware for one route
// app.post('/tasks',requireTitle,(req,res) => {

// })

// //error handling of middleware can be like
// app.use((err,req,res,next) => {
//     console.error(err.message);
//     res.status(err.status || 500).json({error:err.message || 'Something went wrong'});
// });

