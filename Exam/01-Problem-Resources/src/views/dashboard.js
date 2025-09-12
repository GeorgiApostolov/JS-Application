import { html, render } from "lit-html";
import page from "page";
import motorService from "../api/motorService.js";
import { baseMotorcyclesUrl } from "../constants.js";

const mainEl = document.querySelector(`main`);

export default async function motorDashoboardPage() {
  const motors = await motorService.getAllMotors();
  render(dashboardTemplate(motors), mainEl);
}

function dashboardTemplate(motors) {
  return html` <h2>Available Motorcycles</h2>
    ${motors.length > 0
      ? html` <section id="dashboard">
          <!-- Display a div with information about every post (if any)-->

          ${motors.map((motor) => motorsTemplate(motor))}
        </section>`
      : html`<!-- Display an h2 if there are no posts -->
          <h2 class="no-avaliable">No avaliable motorcycles yet.</h2>`}`;
}

function motorsTemplate(motor) {
  return html`
    <div class="motorcycle">
      <img src=${motor.imageUrl} alt="example1" />
      <h3 class="model">${motor.model}</h3>
      <p class="year">Year: ${motor.year}</p>
      <p class="mileage">Mileage: ${motor.mileage} km.</p>
      <p class="contact">Contact Number: ${motor.contact}</p>
      <a class="details-btn" href="/details/${motor._id}">More Info</a>
    </div>
  `;
}
