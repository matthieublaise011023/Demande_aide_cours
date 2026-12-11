//var express = require('express');
//import du module path module de chemin Node.js fournit un certain pour travailler avec les chemins de fichiers
//var path = require('path');
//import du module cookie-parser pour travailler avec les cookies
//var cookieParser = require('cookie-parser');
//import du module morgan pour travailler avec les logs
//var logger = require('morgan');
//import du fichier de route index.js
//var indexRouter = require('./routes/index');
//import du fichier de route users.js
//var usersRouter = require('./routes/users');

//var app = express();
// Déclaration des middlewares utilisées par l'application
//app.use(logger('dev'));
//app.use(express.json());
//app.use(express.urlencoded({ extended: false }));
//app.use(cookieParser());
// On sert les ressources en déclarant le répertoire public
//app.use(express.static(path.join(__dirname, 'public')));
// la racine de l'application utilisera la route déclarer dans index.js
//pp.use('/', indexRouter);
// la route /users utilisera les routes déclarées dans users.js
//app.use('/users', usersRouter);
// On exporte l'application qui sera utilisée par le fichier www qui démarre le serveur
//module.exports = app;

/*
Le app.js reste le plus simple possible.
On initialise ici la connexion à Mongo DB,
On utilise le package CORS installé précédemment en acceptant toutes les origines et en exposant le header "Authorization"
(pour récupérer le token d'authentification côté client)
On déclare notre route principale avec pour url de bas "/".
On ajoute un retour en cas de requête sur une route inexistante (404).
*/

const express = require('express');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const mongodb = require('./db/mongo');

const path = require('path');
const filesRouter = require('./routes/files');

mongodb.initClientDbConnection();

const app = express();

app.use(cors({
    exposedHeaders: ['Authorization'],
    origin:'*'
}));
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended:false }));
app.use(cookieParser());

app.use('/files', filesRouter);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use(function(rep, res, next) {
    res.status(404).json({name: 'API', version: '1.0', status: 404, message: 'not_found'});
});

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

module.exports = app