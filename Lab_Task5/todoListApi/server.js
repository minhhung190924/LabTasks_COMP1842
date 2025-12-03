const express = require('express'),
    app = express(),
    port = process.env.PORT || 3000,
    mongoose = require('mongoose'),
    Task = require('./api/models/todoListModel'), //created model loading here
    bodyParser = require('body-parser');

//mongoose instance connection url coneection
mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://minhhung55217:minhhung55217@fgwweb2.dg69tef.mongodb.net/?appName=FGWWeb2');

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

const routes = require('./api/routes/todoListRoute')//import  route
routes(app); //register the route

app.listen(port);

console.log('todo list RESTful API server started on: ' + port);

