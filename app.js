const account = "fitcheckstorage22";
const sas = "sv=2026-02-06&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2026-07-15T06:55:47Z&st=2026-06-10T22:40:47Z&spr=https&sig=xdukQfycxFXYGVxO07pL4f6F7NaHSxS3iDeAPA4huNI%3D";

async function fetchProducts() {
  const url = `https://${account}.table.core.windows.net/Products()?${sas}`;

  const res = await fetch(url, {
    headers: { "Accept": "application/json" }
  });

  const data = await res.json();
  return data.value;
}

async function fetchFit(productId) {
  const url = `https://${account}.table.core.windows.net/FitResults(PartitionKey='fit',RowKey='${productId}')?${sas}`;

  const res = await fetch(url, {
    headers: { "Accept": "application/json" }
  });

  if (res.status === 404) return null;
  return await res.json();
}

async function render() {
  const products = await fetchProducts();
  const container = document.getElementById("product-list");

  for (const p of products) {
    const fit = await fetchFit(p.RowKey);

    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h2>${p.ProductName}</h2>
      <p>Price: ${p.Price}</p>
      <p>Sizes: ${p.SizesAvailable}</p>
      <p><strong>Recommended Size:</strong> ${fit?.RecommendedSize || "—"}</p>
      <p><strong>Fit Score:</strong> ${fit?.FitScore || "—"}</p>
      <p><strong>Summary:</strong> ${fit?.FitSummary || "—"}</p>
    `;

    container.appendChild(div);
  }
}

render();
