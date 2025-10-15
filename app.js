const dotenv = require('dotenv');
dotenv.config();
const mongo = require('mongoose');
const prompt = require('prompt-sync')();
const customer = require('./customer_model.js');

async function connect() {
    await mongo.connect(process.env.MONGO_URI);
}

connect().then(() => { console.log("Connected.") });

console.log("What would you like to do?: ");
console.log("");
console.log("1. Create a customer");
console.log("2. View all customers");
console.log("3. Update a customer");
console.log("4. Delete a customer");
console.log("5. Quit");

const selectedOption = Number(prompt("Select next option:"))

doNextAction();

async function doNextAction() {
    if(selectedOption === 1) {
        await createCustomer();
    }else if(selectedOption === 2) {
        await viewAllCustomers();
    }else if(selectedOption === 3) {
        await updateCustomer();
    }else if(selectedOption === 4) {
        await deleteCustomer();
    }else if(selectedOption === 5) {
        await finishProgram();
    }
}

async function finishProgram() {
    await mongo.disconnect();

    console.log("Goodbye.")
};

async function createCustomer() {

    const name = prompt("Enter a name:");
    const age = Number(prompt("Enter age: "));

    const newCustomer = await customer.create({
        name: name,
        age: age
    });

    console.log(newCustomer);

    await doNextAction();
};

async function viewAllCustomers() {
    console.log(customer.find({}));
    await doNextAction();
};

async function updateCustomer() {
    await viewAllCustomers();

    let idToUpdate = prompt("Copy and paste the id of the wanted customer: ")

    let customerToUpdate = await customer.findById(idToUpdate);

    if(customerToUpdate !== null) {
        let updatedName = prompt("Enter the updated name.")
        let updatedAge = Number(prompt("Enter the updated age."))

        customerToUpdate.name = updatedName;
        customerToUpdate.age = updatedAge;

        await customerToUpdate.save();
    }else {
        console.log("Invalid customer.")
    }

    await doNextAction();
};

async function deleteCustomer() {

    let idToDelete = prompt("Copy and paste the id of the wanted customer: ")

    let customerToDelete = await customer.findById(idToDelete);

    if(customerToDelete !== null) {
        await customerToDelete.deleteOne();
    }else {
        console.log("Invalid customer.")
    }

    await doNextAction();
};