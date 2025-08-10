import { html, render } from "./../lib/litHtml.js";
import { page } from "../lib/page.js";
import { logout } from "../api/user.js";

const template = () => html``;

export function logoutView() {
  logout().then(() => {
    page.redirect("/");
  });
}
