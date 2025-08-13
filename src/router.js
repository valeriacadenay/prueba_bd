
import { NavBar } from "./components/nav.js";
import { costumersView } from "./view/costumers.js";

export async function router() {
    const app = document.getElementById("app");
    const path = window.location.pathname;

    let view = "";
    
    switch (path) {
        case "/costumers":
            view = await costumersView();
            break;
            
        default:
            view = "<h2>Página no encontrada</h2>";
    }

    app.innerHTML = NavBar() + view;
}