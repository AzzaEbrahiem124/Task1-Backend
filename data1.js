const fs = require("fs");

/////////////////////////////////////////////////////

const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("data15.json").toString();
        return JSON.parse(dataJson);
    } catch {
        return [];
    }
};

const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData);
    fs.writeFileSync("data15.json", allDataJson);
};

/////////////////////////////////////////////////////

const addPerson = (id, fname, lname, age, city) => {

    const people = loadInfo();

    if (people.length >= 10) {
        console.log("You can only add 10 people");
        return;
    }

    const duplicate = people.find(p => p.id === id);

    if (duplicate) {
        console.log("ID already exists");
        return;
    }

    people.push({
        id,
        firstName: fname,
        lastName: lname,
        age,
        city
    });

    saveData(people);
    console.log("Person added successfully");
};

/////////////////////////////////////////////////////

const viewAll = () => {
    console.log(loadInfo());
};

const viewOne = (id) => {
    const people = loadInfo();
    const person = people.find(p => p.id === id);

    if (!person) {
        console.log("Not found ");
    } else {
        console.log(person);
    }
};

const deleteOne = (id) => {
    const people = loadInfo();
    const newPeople = people.filter(p => p.id !== id);
    saveData(newPeople);
    console.log("Deleted ");
};

const deleteAll = () => {
    saveData([]);
    console.log("All deleted ");
};

const viewFull = () => {
    const people = loadInfo();
    people.forEach(p => {
        console.log(`Full Name: ${p.firstName} ${p.lastName} - City: ${p.city}`);
    });
};

/////////////////////////////////////////////////////

module.exports = {
    addPerson,
    viewAll,
    viewOne,
    deleteOne,
    deleteAll,
    viewFull
};
