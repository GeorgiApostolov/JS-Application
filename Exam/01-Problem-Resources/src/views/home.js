import { html, render } from "lit-html";
import page from "page";

const mainEl = document.querySelector(`main`);

export default async function motorHomePage() {
  render(homeTemplate(), mainEl);
}

function homeTemplate() {
  return html` <section id="home">
    <h1>
      Unleash the spirit of speed with <span>Samurider</span> - where samurai
      soul meets Japanese engineering.
    </h1>

    <img src="./images/logo.webp" alt="home" />
  </section>`;
}
