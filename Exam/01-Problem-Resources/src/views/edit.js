import { html, render } from "lit-html";
import page from "page";
import motorService from "../api/motorService.js";

const mainEl = document.querySelector(`main`);

export default async function motorEditPage(ctx) {
  const motorId = ctx.params.id;
  const motor = await motorService.getById(motorId);
  render(editTemplate(motor), mainEl);
}

function editTemplate(motor) {
  return html` <section id="edit">
    <h2>Edit Motorcycle</h2>
    <div class="form">
      <h2>Edit Motorcycle</h2>
      <form class="edit-form" @submit=${(e) => editMotor(e, motor._id)}>
        <input
          type="text"
          name="model"
          id="model"
          placeholder="Model"
          value=${motor.model}
        />
        <input
          type="text"
          name="imageUrl"
          id="moto-image"
          placeholder="Moto Image"
          value=${motor.imageUrl}
        />
        <input
          type="number"
          name="year"
          id="year"
          placeholder="Year"
          value=${motor.year}
        />
        <input
          type="number"
          name="mileage"
          id="mileage"
          placeholder="mileage"
          value=${motor.mileage}
        />
        <input
          type="number"
          name="contact"
          id="contact"
          placeholder="contact"
          value=${motor.contact}
        />
        <textarea
          id="about"
          name="about"
          placeholder="about"
          rows="10"
          cols="50"
        >
${motor.about}</textarea
        >
        <button type="submit">Edit Motorcycle</button>
      </form>
    </div>
  </section>`;
}

async function editMotor(e, motorId) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
  const motorData = Object.fromEntries(formData);

  if (
    !motorData.model ||
    !motorData.about ||
    !motorData.contact ||
    !motorData.imageUrl ||
    !motorData.mileage ||
    !motorData.year
  ) {
    return alert(
      `. Check if all the fields are filled before you send the request`
    );
  }

  try {
    const result = await motorService.update(motorId, motorData);
    page.redirect(`/details/${motorId}`);
  } catch (err) {
    alert(err.message);
  }
}
