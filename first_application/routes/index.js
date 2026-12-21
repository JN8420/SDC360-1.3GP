var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/', function (req, res, next) {
var places = [
{ name: 'Home', rating: 10 },
{ name: 'Lake House', rating: 9 },
{ name: 'A quiet cozy cabin', rating: 8 },
{ name: 'New York City', rating: 1 },
{ name: 'Traffic', rating: 1 }
];
// create a name
var myname = "Joseph Nettleton";
res.render('index', {
title: 'Favorite Places',
places: places,
myname: myname
});
});
module.exports = router;