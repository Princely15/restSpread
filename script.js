
//Task 1- a function using rest to print sightings within sanctuary

function logAniSights (...ani) {
    console.log (`Animal Sightings: ${ani}`);
}
logAniSights('lemur', 'shark', 'muskrat', 'dove')

// Task 2 - Use *spread* to make list of comprehensive habs


const forestHabs = ['Forest A', 'Forest B'];
const savannahHabs = ['Sav A', 'Sav B'];

const mergedHabs = [...forestHabs,...savannahHabs]

    console.log(`Merged Habitats: ${mergedHabs}`);


// Task 3 - Use *rest* operator to update status and condition

const lemurStatus = {
    Pop: 519,
    Condition: "Vunerable"
}
const updatedLemurStatus = {
    ...lemurStatus,
    Pop: 249,
    Condition: "Dangerous"
}
const muskratStatus = {
    Pop: 1340,
    Condition: "Thriving"
}
const updatedMuskratStatus = {
    ...lemurStatus,
    Pop: 1789,
    Condition: "Excellent"
}

console.log(`Lemur Status: ${lemurStatus}. Updated Lemur Status: ${updatedLemurStatus}`)
console.log(`Muskrat Status: ${muskratStatus}. Updated Muskrat Status: ${updatedMuskratStatus}`)
// Task 4 - Duplicate animal profile. 

const muskratProfile = {
    name:  "Zangetsu",
    age: 1,
    species: "muskrattificus loacious"
}
const muskratGeneProfile = {
    ...muskratProfile,
    GeneticQuality: "Adequate"
}

console.log(`Muskrat Profile: ${muskratProfile}. Muskrat Genetic Profile ${muskratGeneProfile}`)

// What this does is that it doesnt over write the original 'muskratProfile'
// identity; instead, it adds to it in a new object.

// Task 5 - 

const ecosystemQuality = {
    waterQuality: "Perfect",
    foodSupply: {
        herbivores: "Abundant",
        carnivores: "Most Abundant"
    }
};

const updatedEcoQuality = { 
    ...ecosystemQuality, foodSupply: {
        ...ecosystemQuality.foodSupply,
        carnivores: "Empty Reserves"
    }
};

console.log(`Original Ecosystem: ${ecosystemQuality}`);
console.log(`New Ecosystem Report: ${updatedEcoQuality}`);

// Even though it is a shallow copy, the object is refrenced to and therefore updated

