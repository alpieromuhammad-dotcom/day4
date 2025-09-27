// Data project (cuma 2 aja)
const projects = [
  {
    name: "Sistem Informasi Distribusi hasil laut - 2024",
    duration: "5 bulan",
    desc: "Web App untuk mendata proses distribusi hasil laut.",
    image: "project1.png"
  },
  {
    name: "Tannesia ",
    duration: "2 minggu",
    desc: "Aplikasi landing page Promosi produk.",
    image: "project2.png"
  }
];

// Ambil container project
const projectList = document.getElementById("projectList");

// Looping semua project (total 2)
if (projectList) {
  projects.forEach((project) => {
    const col = document.createElement("div");
    col.classList.add("col-md-6", "mb-4");

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${project.image}" class="card-img-top" alt="${project.name}">
        <div class="card-body">
          <h5 class="card-title">${project.name}</h5>
          <p class="card-text"><strong>Durasi:</strong> ${project.duration}</p>
          <p class="card-text">${project.desc}</p>
          <a href="detail.html" class="btn btn-dark">Detail</a>
        </div>
      </div>
    `;

    projectList.appendChild(col);
  });
}
