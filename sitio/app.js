{
  const todos = (s) => document.querySelectorAll(s);

  // La nota escrita en la Mac aparece pegada en los otros equipos.
  const texto = document.getElementById("texto");
  const copiar = (animar) => {
    for (const p of todos("[data-copia]")) {
      p.textContent = texto.value || "Nada copiado todavía";
      const nota = p.parentElement;
      nota.classList.remove("pega");
      if (animar) { void nota.offsetWidth; nota.classList.add("pega"); }
    }
  };
  texto.addEventListener("input", () => copiar(true));
  copiar(false);

  // Destaca la descarga del sistema desde el que se visita.
  const ua = navigator.userAgent;
  const so = /android/i.test(ua) ? "android" : /iphone|ipad/i.test(ua) || (/mac/i.test(ua) && navigator.maxTouchPoints > 1) ? ""
    : /windows/i.test(ua) ? "windows" : /mac/i.test(ua) ? "mac" : "";
  if (so) for (const e of todos(`[data-so="${so}"]`)) e.classList.add("mio");

  // Los enlaces ya apuntan al último release; esto solo añade la versión y el tamaño.
  fetch("https://api.github.com/repos/JansenDev/pegatodo-web/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((r) => {
      const fecha = new Date(r.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      document.getElementById("version").textContent = `Versión ${r.tag_name.replace(/^v/, "")}, del ${fecha}. Gratis, sin cuentas y sin anuncios.`;
      for (const s of todos("[data-peso]")) {
        const a = r.assets.find((x) => x.name === s.dataset.peso);
        if (a) s.textContent += `, ${(a.size / 1048576).toLocaleString("es", { maximumFractionDigits: 1 })} MB`;
      }
    })
    .catch(() => {});
}
