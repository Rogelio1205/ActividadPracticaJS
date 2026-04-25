const validCredentials = {
    email: "admin@tec.mx",
    password: "Admin1234",
};

function Login(event) {
    event.preventDefault();

    const email    = document.getElementById("exampleInputEmail1").value.trim();
    const password = document.getElementById("exampleInputPassword1").value;
    const errorMessage = document.getElementById("loginError");

    errorMessage.classList.add("d-none");

    if (!email || !password) {
        errorMessage.textContent = "Por favor completa todos los campos.";
        errorMessage.classList.remove("d-none");
        return;
    }

    if (email === validCredentials.email && password === validCredentials.password) {
        window.location.href = "/public/profile/index.html";
    } else {
        errorMessage.textContent = "Correo o contraseña incorrectos.";
        errorMessage.classList.remove("d-none");
        document.getElementById("exampleInputPassword1").value = "";
    }
}

function ContentSelected() {
    const selected  = document.querySelector('input[name="contactRadio"]:checked');
    const actionBtn = document.getElementById("radioActionBtn");
    const contents  = document.querySelectorAll(".radio-content");

    contents.forEach(el => el.classList.add("d-none"));

    if (selected) {
        const target = document.getElementById("content-" + selected.value);
        if (target) target.classList.remove("d-none");
        actionBtn.disabled = false;
        actionBtn.textContent = "Registrarme con: " + selected.dataset.label;
    }
}

function CheckboxSelected() {
    const cb1 = document.getElementById("terminos1");
    const cb2  = document.getElementById("terminos2");
    const btn  = document.getElementById("checkboxBtn");
    btn.disabled = !(cb1.checked && cb2.checked);
}

async function LoadCountryData() {
    const countrySelect = document.getElementById("countrySelect");
    const regionSelect  = document.getElementById("regionSelect");
    if (!countrySelect || !regionSelect) return;

    try {
        const res       = await fetch("https://raw.githubusercontent.com/country-regions/country-region-data/master/data.json");
        const countries = await res.json();

        countries.forEach(c => {
            const opt = document.createElement("option");
            opt.value = c.countryShortCode;
            opt.textContent = c.countryName;
            opt.dataset.regions = JSON.stringify(c.regions);
            countrySelect.appendChild(opt);
        });

        countrySelect.addEventListener("change", () => {
            const sel     = countrySelect.options[countrySelect.selectedIndex];
            const regions = JSON.parse(sel.dataset.regions || "[]");
            regionSelect.innerHTML = '<option value="">— Selecciona una región —</option>';
            regionSelect.disabled  = regions.length === 0;
            regions.forEach(r => {
                const opt = document.createElement("option");
                opt.value = r.shortCode || r.name;
                opt.textContent = r.name;
                regionSelect.appendChild(opt);
            });
        });
    } catch (err) {
        console.error("Error cargando países:", err);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    if (loginForm) loginForm.addEventListener("submit", Login);

    document.querySelectorAll('input[name="contactRadio"]').forEach(r => {
        r.addEventListener("change", ContentSelected);
    });

    ["terminos1", "terminos2"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", CheckboxSelected);
    });

    LoadCountryData();
});