import page from "page";

import motorCreatePage from "./views/create.js";
import motorDashoboardPage from "./views/dashboard.js";
import motorDetailsPage from "./views/details.js";
import motorEditPage from "./views/edit.js";
import motorHomePage from "./views/home.js";
import motorLoginPage from "./views/login.js";
import motorRegisterPage from "./views/register.js";
import motorSearchPage from "./views/search.js";
import motorNavigation from "./middlewares/navigation.js";

page(motorNavigation);
page(`/`, motorHomePage);
page(`/register`, motorRegisterPage);
page(`/login`, motorLoginPage);
page(`/dashboard`, motorDashoboardPage);
page(`/create`, motorCreatePage);
page(`/details/:id`, motorDetailsPage);
page(`/edit/:id`, motorEditPage);
page(`/search`, motorSearchPage);

page.start();
