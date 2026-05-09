import { getPets, getWalkers } from "./database.js";

const pets = getPets()
const walkers = getWalkers()

const findWalker = (pet, allWalker) => {
    let petWalker = ""

    for (const walker of allWalker) {
        if (walker.id === pet.walkerId) {
            petWalker = walker
        }
    }
    return petWalker
}

export const Assignments = () => {
    let assignmentHTML = "<ul>"

    for (const currentPet of pets) {
        const currentPetWalker = findWalker(currentPet, walkers)
        assignmentHTML += `
            <li>
                ${currentPet.name} is being walked by ${currentPetWalker.name} in ${currentPetWalker.city}
            </li>                
    
        `
    }
    assignmentHTML += "</ul>"
    return assignmentHTML
}