const yargs = require("yargs");
const data1 = require("./data1");



yargs.command({
    command: "add",
    describe: "Add a new person to the system (maximum 10 people allowed)",

    builder: {
        id: {
            describe: "Unique ID for the person",
            demandOption: true,
            type: "string"
        },
        fname: {
            describe: "First name of the person",
            demandOption: true,
            type: "string"
        },
        lname: {
            describe: "Last name of the person",
            demandOption: true,
            type: "string"
        },
        age: {
            describe: "Age of the person",
            demandOption: true,
            type: "string"
        },
        city: {
            describe: "City where the person lives",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        data1.addPerson(x.id, x.fname, x.lname, x.age, x.city);
    }
});



yargs.command({
    command: "viewAll",
    describe: "Display all stored people data",

    handler: () => {
        data1.viewAll();
    }
});



yargs.command({
    command: "view",
    describe: "Display data of a specific person using their ID",

    builder: {
        id: {
            describe: "ID of the person to view",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        data1.viewOne(x.id);
    }
});



yargs.command({
    command: "delete",
    describe: "Delete a specific person using their ID",

    builder: {
        id: {
            describe: "ID of the person to delete",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        data1.deleteOne(x.id);
    }
});



yargs.command({
    command: "deleteAll",
    describe: "Delete all stored people from the system",

    handler: () => {
        data1.deleteAll();
    }
});


yargs.command({
    command: "viewFull",
    describe: "Display full name (first + last) and city of each person",

    handler: () => {
        data1.viewFull();
    }
});

yargs.parse();
