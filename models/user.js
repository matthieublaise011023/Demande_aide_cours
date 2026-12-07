const mongoose = require('mongoose');
const Schema = mongoose.Schema
// On importe le module bcrypt qui permet de hacher des expressions
const bcrypt = require('bcrypt');

const User = new Schema({
    name: {
        type : String,
        trim : true,
        required: [true, 'Le nom est requis']
    },
    firstname: {
        type: String,
        trim: true
    },
    email: {
        type : String,
        trim : true,
        required : [true, 'Lemail est requis'],
        unique : true, //index unique
        lowercase: true
    },
    password: {
        type: String,
        trim: true,
    }
}, {
    // ajoute 2 champs au document createAt et updateAt
    timestamps: true
});

// Hash le mot de passe quand il est modifié
User.pre('save', function() {
    if (!this.isModified('password')) {
        return;
    }
    
    this.password = bcrypt.hashSync(this.password, 10);

});

module.exports = mongoose.model('User', User);