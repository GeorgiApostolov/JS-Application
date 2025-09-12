import { html, render } from "lit-html";
import page from "page";
import { getToken } from "../utils.js";
import usersService from "../api/usersService.js";

const headerEl = document.querySelector(`header`);

export default function motorNavigation(ctx, next) {
  const token = getToken();
  render(navigationTemplate(token), headerEl);
  next();
}

function navigationTemplate(token) {
  return html` <a id="logo" href="/"
      ><img id="logo-img" src="./images/logo.webp" alt=""
    /></a>

    <nav>
      <div>
        <a href="/dashboard">Motorcycles</a>
        <a href="/search">Search</a>
      </div>

      ${token
        ? html`<div class="user">
            <a href="/create">Add Motorcycle</a>
            <a @click=${logoutUser}>Logout</a>
          </div>`
        : html`<div class="guest">
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </div>`}
    </nav>`;
}

async function logoutUser() {
  try {
    await usersService.logout();
    page.redirect(`/`);
  } catch (err) {
    alert(err.message);
  }
}
