const express = require('express');
const path = require('path');
const app = express();
const mainRouter = require('./routes/index') 
const productRouter = require('./routes/products');
const ErrorHandler = require('./errors/Error-Handler');
const { error } = require('console');
const PORT = process.env.PORT || 3000

app.set('view engine', 'ejs')

// console.log(app.get('view engine'));
// console.log(app.get('views'));

app.use(express.static('public'))  // for static rendering
app.use(express.json()) 

app.use(mainRouter)
app.use(productRouter)



app.use((req, res, next)=> {
     res.json({ message: 'Page not found!'})
});

app.use((err, req, res, next) => {
    if (err instanceof ErrorHandler) {
        
        res.status(err.status).json({
            error: {
                message: err.msg,
                status: err.status
            }
        })
    } else {
        res.status(500).json({
            error: {
                message: err.msg,
                status: err.status
            }
        })
    }
    
})

app.listen(PORT, () => {
    console.log(`Server is listing on port ${PORT}`);
    
});