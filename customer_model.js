const mongo = require('mongoose');

const customerSchema = mongo.Schema({
    name: String,
    age: Number
});

const customer = mongo.model('customer', customerSchema);

module.exports = customer;