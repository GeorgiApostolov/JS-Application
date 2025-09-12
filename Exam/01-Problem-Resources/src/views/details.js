import { html, render } from "lit-html";
import page from "page";
import motorService from "../api/motorService.js";
import { getUserId } from "../utils.js";

const mainEl = document.querySelector(`main`);

export default async function motorDetailsPage(ctx) {
  const motorId = ctx.params.id;
  const motor = await motorService.getById(motorId);
  render(detailsTemplate(motor), mainEl);
}

function detailsTemplate(motor) {
  const motorOwnerId = motor._ownerId;
  const userId = getUserId();
  return html` <section id="details">
    <div id="details-wrapper">
      <img id="details-img" src=${motor.imageUrl} alt="example1" />
      <p id="details-title">${motor.model}</p>
      <div id="info-wrapper">
        <div id="details-description">
          <p class="year">Year: ${motor.year}</p>
          <p class="mileage">Mileage: ${motor.mileage} km.</p>
          <p class="contact">Contact Number: ${motor.contact}</p>
          <p id="motorcycle-description">${motor.about}</p>
        </div>
        <!--Edit and Delete are only for creator-->
        ${motorOwnerId === userId
          ? html`<div id="action-buttons">
              <a href="/edit/${motor._id}" id="edit-btn">Edit</a>
              <a href="" id="delete-btn" @click=${() => deleteMotor(motor._id)}
                >Delete</a
              >
            </div>`
          : ``}
      </div>
    </div>
  </section>`;
}

async function deleteMotor(motorId) {
  const confirmDelete = confirm(`Are you sure you want to delete this motor?`);
  if (confirmDelete) {
    try {
      await motorService.deleteById(motorId);
      page.redirect(`/dashboard`);
    } catch (err) {
      alert(err.message);
    }
  }
}
