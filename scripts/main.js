import { walkers } from "./walkers.js"
import { RegisteredPets } from "./registeredPets.js"
import { CityList } from "./cityList.js"
import { Assignments } from "./assignments.js"

const mainContainer = document.querySelector("#container")

const applicationHTML = `
<h1> Walk Alongs w. Doggy Deshawn </h1>
<article class="details">
    <h1> howdy </h1>
    <section class="detail--column list details__cities">
        <h2>Walkers</h2>
        ${walkers()}
    </section>
    <section>  
        <h2>Registered Pets</h2>
        ${RegisteredPets()}
    </section>
    <section> 
        <h2> Hi Poops <h2> 
        ${CityList()}
    </section>
</article>

<article class="assignments">
    <h2> we got this </h2>
    ${Assignments()}
</article>


`

mainContainer.innerHTML = applicationHTML