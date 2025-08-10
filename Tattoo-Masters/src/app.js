import { page } from "./lib/page.js";

import { loginView } from "./views/login.js";
import { registerView } from "./views/register.js";
import { homeView } from "./views/home.js";
import { detailsView } from "./views/details.js";
import { createView } from "./views/create.js";
import { dashboardView } from "./views/dashboard.js";
import { editView } from "./views/edit.js";
import { logoutView } from "./views/logout.js";
import { renderNavigaiton } from "./middleware/navigation.js";

// middlewares проверява дали сме логнати или не сме
page(renderNavigaiton);
// routing pages
page("/", homeView);
page("/login", loginView);
page("/register", registerView);
page("/logout", logoutView);
page("/create", createView);
page("/dashboard", dashboardView);
page("/dashboard/:id", detailsView);
page("/edit/:id", editView);

// start pagejs
page();
