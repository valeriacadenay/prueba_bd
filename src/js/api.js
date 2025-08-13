const API_URL = "http://localhost:3000";

export async function getCotumers() {
    const res = await fetch(`${API_URL}/costumers`);
    return await res.json();
}

export async function addCostumer(costumer) {
    const res = await fetch(`${API_URL}/costumers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(costumer)
    });
    return await res.json();
}

export async function deleteCostumer(id) {
    const res = await fetch(`${API_URL}/costumer/${id}`, {
        method: "DELETE"
    });
    return await res.json();
}

export async function updateCostumer(id, costumer) {
    const res = await fetch(`${API_URL}/costumers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(costumer)
    });
    return await res.json();
}
