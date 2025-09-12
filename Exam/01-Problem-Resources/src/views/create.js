import { html, render } from "lit-html";
import page from "page";
import motorService from "../api/motorService.js";

const mainEl = document.querySelector(`main`);

export default async function motorCreatePage() {
  render(createTemplate(), mainEl);
}

function createTemplate() {
  return html` <section id="create">
    <h2>Add Motorcycle</h2>
    <div class="form">
      <h2>Add Motorcycle</h2>
      <form class="create-form" @submit=${createMotor}>
        <input type="text" name="model" id="model" placeholder="Model" />
        <input
          type="text"
          name="imageUrl"
          id="moto-image"
          placeholder="Moto Image"
        />
        <input type="number" name="year" id="year" placeholder="Year" />
        <input
          type="number"
          name="mileage"
          id="mileage"
          placeholder="mileage"
        />
        <input type="text" name="contact" id="contact" placeholder="contact" />
        <textarea
          id="about"
          name="about"
          placeholder="about"
          rows="10"
          cols="50"
        ></textarea>
        <button type="submit">Add Motorcycle</button>
      </form>
    </div>
  </section>`;
}

async function createMotor(e) {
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
  console.log(motorData);

  try {
    const result = await motorService.create(motorData);
    page.redirect(`/dashboard`);
  } catch (err) {
    alert(err.message);
  }
}
