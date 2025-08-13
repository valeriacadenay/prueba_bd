import { getCotumers, addCostumer, deleteCostumer, updateCostumer } from "../js/api.js";

let editMode = false;
let editId = null;

export async function costumersView() {
  const costumers = await getCotumers();

  let html = `
    <h2>Costumers</h2>
    <form id="formCostumer">
      <input name="full_name" placeholder="Nombre completo" required />
      <input name="identification" placeholder="Identificación" required />
      <input name="address" placeholder="Direccion" required />
      <input name="phone" placeholder="Teléfono" required />
      <input name="email" placeholder="Email" required />
      <button type="submit" id="btnSubmit">Agregar</button>
    </form>

    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Identificación</th>
          <th>Direccion</th>
          <th>Telefono</th>
          <th>Email</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  costumers.forEach((u) => {
    html += `
      <tr>
        <td>${u.id_costumer}</td>
        <td>${u.full_name ?? ""}</td>
        <td>${u.address ?? ""}</td>
        <td>${u.phone ?? ""}</td>
        <td>${u.email ?? ""}</td>
        <td>
          <button class="editar" data-id="${u.id_costumer}">Editar</button>
          <button class="eliminar" data-id="${u.id_costumer}">Eliminar</button>
        </td>
      </tr>
    `;
  });

  html += `
      </tbody>
    </table>
  `;

  setTimeout(() => {
    const form = document.getElementById("formCostumer");
    const btnSubmit = document.getElementById("btnSubmit");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));

      if (editMode) {
        await updatecostumer(editId, data);
        editMode = false;
        editId = null;
        btnSubmit.textContent = "Agregar";
      } else {
        await addcostumer(data);
      }
      rendercostumers();
    });

    // Botón Eliminar
    document.querySelectorAll(".eliminar").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        await deletecostumer(id);
        rendercostumers();
      });
    });

    // Botón Editar
    document.querySelectorAll(".editar").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const costumer = costumers.find((u) => u.id_costumer == id);
        if (costumer) {
          form.full_name.value = costumer.full_name ?? "";
          form.identification.value = costumer.identification ?? "";
          form.address.value = costumer.address ?? "";
          form.phone.value = costumer.phone ?? "";
          form.email.value = costumer.email ?? "";
          editMode = true;
          editId = id;
          btnSubmit.textContent = "Actualizar";
        }
      });
    });
  }, 0);

  return html;
}

async function rendercostumers() {
  document.getElementById("app").innerHTML = await costumersView();
}