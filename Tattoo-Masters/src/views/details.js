import { deleteTattoo, getTattooById } from "../api/tattoo.js";
import { getUserData } from "../util/user.js";
import { page } from "../lib/page.js";
import { html, render } from "./../lib/litHtml.js";

const template = (tattoo, isOwner, onDelete) => html` <!-- Details page -->
  <section id="details">
    <div id="details-wrapper">
      <img id="details-img" src="${tattoo.imageUrl}" alt="example1" />
      <div>
        <div id="info-wrapper">
          <p id="details-type">${tattoo.type}</p>
          <div id="details-description">
            <p id="user-type">${tattoo.userType}</p>
            <p id="description">${tattoo.description}</p>
          </div>
          <h3>Like tattoo:<span id="like">0</span></h3>
          <!--Edit and Delete are only for creator-->
          <div id="action-buttons">
            ${isOwner
              ? html`
                  <a href="/edit/${tattoo._id}" id="edit-btn">Edit</a>
                  <a id="delete-btn" @click=${onDelete}>Delete</a>
                `
              : null}

            <!--Bonus - Only for logged-in users ( not authors )-->
            <a href="/like" id="like-btn">Like</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

export async function detailsView(ctx) {
  const { id } = ctx.params;
  const tattoo = await getTattooById(id);
  const userData = getUserData();
  const isOwner = userData?._id === tattoo?._ownerId;

  render(template(tattoo, isOwner, () => deleteHandler(id)));
}

async function deleteHandler(id) {
  const choice = confirm("Are you sure?");
  if (!choice) {
    return;
  }
  await deleteTattoo(id);

  page.redirect(`/dashboard`);
}
