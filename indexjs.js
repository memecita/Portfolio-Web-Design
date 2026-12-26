const proyectos = [
    {
        nombre: "Portfolio 2025",
        descripcion: 'Mi primer proyecto "Portfolio".',
        imagen: "proyecto1.png",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/Portafolio-2025/"
    },
    {
        nombre: "Primer Formulario",
        descripcion: "Mi primer formulario, es solo una estructura.",
        imagen: "proyecto2.PNG",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/Primer-Formulario/"
    },
    {
        nombre: "Hotel El Prisma",
        descripcion: "Página de hotel de ejemplo.",
        imagen: "proyecto8.PNG",
        tecnologias: ["CANVA"],
        enlace: "https://boar-mcjyms.my.canva.site/"
    },
    {
        nombre: "Página Veterinaria",
        descripcion: "Página con temática de veterinaria y varias secciones.",
        imagen: "proyecto3.png",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/Veterinaria/"
    },
    {
        nombre: "Calculadora con JS",
        descripcion: "Calculadora de suma, resta, división y multiplicación.",
        imagen: "proyecto4.png",
        tecnologias: ["HTML", "CSS", "JAVASCRIPT"],
        enlace: "https://memecita.github.io/Calculadora/"
    },
    {
        nombre: "Pasteleria Papatolio",
        descripcion: "Mi favorito, un carrusel basado en una pastelería.",
        imagen: "proyecto5.png",
        tecnologias: ["HTML", "CSS", "JAVASCRIPT"],
        enlace: "https://memecita.github.io/Pasteleria-Papatolio/"
    },
     {
        nombre: "Página con Figma",
        descripcion: "Tienda virtual con productos.",
        imagen: "proyecto7.png",
        tecnologias:  ["FIGMA"],
        enlace: "https://www.figma.com/design/ZFCngBwVRWJCbiSKNQC3gv/Storeme?node-id=0-1&p=f&t=5tPbU59VZjL6iwQy-0"
    },
    {
        nombre: "Página con Figma",
        descripcion: "Biblioteca virtual con varias secciones.",
        imagen: "Proyecto 6.png",
        tecnologias: ["FIGMA"],
        enlace: "https://www.figma.com/design/9rvaevp0sTdJCTIq0Fka0f/Sin-t%C3%ADtulo?node-id=14-144&t=hcdxjgM12nItZGRp-0"
    },
    {
        nombre: "Panaderia H & R",
        descripcion: "Panaderia y catalogo de facturas.",
        imagen: "proyecto9.png",
        tecnologias: ["JS", "HTML", "CSS"],
        enlace: "https://memecita.github.io/Panadera-hyr/"
    }
];

let cuantasVeVisible = 4;
let posicion = 0;

const track = document.getElementById("carrusel-track");
const indicadores = document.getElementById("indicadores-proyectos");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");

function obtenerCantidadVisible() {
    if (window.innerWidth <= 650) {
        return 1;
    } else if (window.innerWidth <= 950) {
        return 2;
    }
    return 4;
}

function renderizarProyectos() {
    track.innerHTML = "";

    proyectos.forEach(function(proyecto) {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("proyecto-card");

        const etiquetas = proyecto.tecnologias.map(function(tecnologia) {
            return `<span>${tecnologia}</span>`;
        }).join("");

        tarjeta.innerHTML = `
            <img src="${proyecto.imagen}" alt="Vista previa de ${proyecto.nombre}">
            <div class="proyecto-info">
                <h3>${proyecto.nombre}</h3>
                <p>${proyecto.descripcion}</p>
                <div class="tags">${etiquetas}</div>
                <a href="${proyecto.enlace}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        `;

        track.appendChild(tarjeta);
    });

    renderizarIndicadores();
    actualizarCarrusel();
}

function renderizarIndicadores() {
    indicadores.innerHTML = "";
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);

    for (let i = 0; i < totalPaginas; i++) {
        const punto = document.createElement("button");
        punto.type = "button";
        punto.classList.add("punto-proyecto");
        punto.setAttribute("aria-label", "Ir a la página " + (i + 1));

        punto.addEventListener("click", function() {
            posicion = i;
            actualizarCarrusel();
        });

        indicadores.appendChild(punto);
    }
}

function actualizarCarrusel() {
    const tarjeta = track.querySelector(".proyecto-card");
    if (!tarjeta) return;

    const espacio = parseFloat(getComputedStyle(track).gap) || 0;
    const anchoTarjeta = tarjeta.getBoundingClientRect().width;
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);

    if (posicion >= totalPaginas) {
        posicion = totalPaginas - 1;
    }

    let primeraTarjeta = posicion * cuantasVeVisible;

    if (posicion === totalPaginas - 1) {
        primeraTarjeta = Math.max(0, proyectos.length - cuantasVeVisible);
    }

    const desplazamiento = primeraTarjeta * (anchoTarjeta + espacio);
    track.style.transform = `translateX(-${desplazamiento}px)`;

    btnAnterior.disabled = posicion === 0;
    btnSiguiente.disabled = posicion === totalPaginas - 1;

    document.querySelectorAll(".punto-proyecto").forEach(function(punto, indice) {
        punto.classList.toggle("activo", indice === posicion);
        punto.setAttribute("aria-current", indice === posicion ? "true" : "false");
    });
}

function moverCarrusel(direccion) {
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);
    posicion += direccion;

    if (posicion < 0) posicion = 0;
    if (posicion >= totalPaginas) posicion = totalPaginas - 1;

    actualizarCarrusel();
}

function ajustarCarrusel() {
    const nuevaCantidad = obtenerCantidadVisible();

    if (nuevaCantidad !== cuantasVeVisible) {
        cuantasVeVisible = nuevaCantidad;
        posicion = 0;
        renderizarIndicadores();
    }

    actualizarCarrusel();
}

function cambiarTema() {
    document.body.classList.toggle("oscuro");

    const boton = document.getElementById("btn-tema");
    const estaOscuro = document.body.classList.contains("oscuro");

    boton.textContent = estaOscuro ? "Modo Claro" : "Modo Oscuro";
    boton.setAttribute("aria-pressed", estaOscuro ? "true" : "false");
}

function configurarMenu() {
    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu-principal");

    boton.addEventListener("click", function() {
        const abierto = menu.classList.toggle("menu-abierto");
        boton.classList.toggle("activo", abierto);
        boton.setAttribute("aria-expanded", abierto ? "true" : "false");
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach(function(enlace) {
        enlace.addEventListener("click", function() {
            menu.classList.remove("menu-abierto");
            boton.classList.remove("activo");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
        });
    });
}

document.addEventListener("DOMContentLoaded", function() {
    cuantasVeVisible = obtenerCantidadVisible();

    renderizarProyectos();
    configurarMenu();

    btnAnterior.addEventListener("click", function() {
        moverCarrusel(-1);
    });

    btnSiguiente.addEventListener("click", function() {
        moverCarrusel(1);
    });

    document.getElementById("btn-tema").addEventListener("click", cambiarTema);

    window.addEventListener("resize", ajustarCarrusel);

    // Animaciones de aparición al desplazarse por la página.
    const elementosAnimados = document.querySelectorAll(
        ".acerca, .seccion, .subtitulos, .pregunta, .datos-contenedor, .contacto-contenedor, footer"
    );

    elementosAnimados.forEach(function(elemento) {
        elemento.classList.add("animar-entrada");
    });

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(function(entradas, observer) {
            entradas.forEach(function(entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observer.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });

        elementosAnimados.forEach(function(elemento) {
            observador.observe(elemento);
        });
    } else {
        elementosAnimados.forEach(function(elemento) {
            elemento.classList.add("visible");
        });
    }

    // Barra que muestra cuánto se recorrió de la página.
    const barraProgreso = document.getElementById("barra-progreso");
    const botonArriba = document.getElementById("volver-arriba");

    function actualizarProgreso() {
        const recorrido = document.documentElement.scrollHeight - window.innerHeight;
        const porcentaje = recorrido > 0 ? (window.scrollY / recorrido) * 100 : 0;

        barraProgreso.style.width = porcentaje + "%";
        botonArriba.classList.toggle("mostrar", window.scrollY > 450);
    }

    window.addEventListener("scroll", actualizarProgreso, { passive: true });
    actualizarProgreso();

    botonArriba.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Resalta el enlace de la sección que se está viendo.
    const secciones = document.querySelectorAll("main section[id]");
    const enlacesMenu = document.querySelectorAll("#menu-principal a[href^='#']");

    if ("IntersectionObserver" in window) {
        const observadorSecciones = new IntersectionObserver(function(entradas) {
            entradas.forEach(function(entrada) {
                if (entrada.isIntersecting) {
                    enlacesMenu.forEach(function(enlace) {
                        const activo = enlace.getAttribute("href") === "#" + entrada.target.id;
                        if (activo) {
                            enlace.setAttribute("aria-current", "location");
                        } else {
                            enlace.removeAttribute("aria-current");
                        }
                    });
                }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        secciones.forEach(function(seccion) {
            observadorSecciones.observe(seccion);
        });
    }
});

// ===== MEJORAS (animaciones extra) =====
// mejoras.js — va DESPUÉS de indexjs.js (los dos con defer). No cambia ningún texto.
document.addEventListener("DOMContentLoaded", function () {
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raiz = document.documentElement;
    const btnTema = document.getElementById("btn-tema");

    // --- Fondo en capas ---
    const fondo = document.createElement("div");
    fondo.className = "fondo-animado";
    fondo.setAttribute("aria-hidden", "true");
    fondo.innerHTML = '<div class="fondo-capa fondo-claro"></div><div class="fondo-capa fondo-oscuro"></div>';
    document.body.prepend(fondo);

    // --- Tema: recuerda la elección y cambia con un círculo que se expande ---
    function aplicarTema(oscuro) {
        document.body.classList.toggle("oscuro", oscuro);
        btnTema.textContent = oscuro ? "Modo Claro" : "Modo Oscuro";
        btnTema.setAttribute("aria-pressed", oscuro ? "true" : "false");
        try { localStorage.setItem("tema", oscuro ? "oscuro" : "claro"); } catch (e) {}
    }

    try {
        if (localStorage.getItem("tema") === "oscuro") {
            raiz.classList.add("vt-activo");
            aplicarTema(true);
            requestAnimationFrame(function () { requestAnimationFrame(function () { raiz.classList.remove("vt-activo"); }); });
        }
    } catch (e) {}

    // Captura el clic antes que indexjs.js para envolver el cambio en la transición.
    document.addEventListener("click", function (e) {
        if (!e.target.closest("#btn-tema")) return;
        e.stopPropagation();
        const oscuro = !document.body.classList.contains("oscuro");
        if (!document.startViewTransition || reducido) { aplicarTema(oscuro); return; }

        const r = btnTema.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        raiz.classList.add("vt-activo");
        const t = document.startViewTransition(function () { aplicarTema(oscuro); });
        t.ready.then(function () {
            raiz.animate(
                { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radio + "px at " + x + "px " + y + "px)"] },
                { duration: 750, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
            );
        });
        t.finished.finally(function () { raiz.classList.remove("vt-activo"); });
    }, true);

    // --- Partículas flotantes ---
    if (!reducido) {
        const cont = document.createElement("div");
        cont.className = "particulas";
        cont.setAttribute("aria-hidden", "true");
        const simbolos = ["✦", "✧", "✩", "⋆"];
        const n = innerWidth < 650 ? 14 : 28;
        for (let i = 0; i < n; i++) {
            const s = document.createElement("span");
            s.textContent = simbolos[i % 4];
            s.style.cssText = "left:" + Math.random() * 100 + "%;font-size:" + (10 + Math.random() * 20) + "px;" +
                "animation-duration:" + (16 + Math.random() * 22) + "s;animation-delay:-" + Math.random() * 30 + "s";
            if (i % 3 === 0) s.className = "alt";
            cont.appendChild(s);
        }
        document.body.prepend(cont);
    }

    // --- Brillo que sigue al cursor (solo con mouse) ---
    if (!reducido && window.matchMedia("(pointer: fine)").matches) {
        const g = document.createElement("div");
        g.className = "brillo-cursor";
        g.setAttribute("aria-hidden", "true");
        document.body.prepend(g);
        let tx = 0, ty = 0, cx = 0, cy = 0;
        addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; g.classList.add("on"); }, { passive: true });
        (function bucle() {
            cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
            g.style.transform = "translate(" + (cx - 190) + "px," + (cy - 190) + "px)";
            requestAnimationFrame(bucle);
        })();
    }

    // --- Parallax suave de la foto ---
    const banner = document.querySelector(".banner");
    const foto = document.querySelector(".Mi-foto");
    if (!reducido && banner && foto) {
        banner.addEventListener("pointermove", function (e) {
            if (e.pointerType !== "mouse") return;
            const r = banner.getBoundingClientRect();
            foto.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 18 + "px");
            foto.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 12 + "px");
        });
        banner.addEventListener("pointerleave", function () {
            foto.style.setProperty("--px", "0px");
            foto.style.setProperty("--py", "0px");
        });
    }

    // --- Inclinación 3D + luz en tarjetas ---
    let activa = null;
    function soltar(el) {
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
    }
    if (!reducido) {
        document.addEventListener("pointermove", function (e) {
            if (e.pointerType !== "mouse") return;
            const el = e.target.closest(".tarjeta-perfil, .proyecto-card");
            if (el !== activa) { soltar(activa); activa = el; }
            if (!el) return;
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            el.style.setProperty("--mx", x + "px");
            el.style.setProperty("--my", y + "px");
            el.style.setProperty("--rx", ((0.5 - y / r.height) * 8).toFixed(2) + "deg");
            el.style.setProperty("--ry", ((x / r.width - 0.5) * 8).toFixed(2) + "deg");
        }, { passive: true });
    }

    // --- Escalonado de chips y títulos ---
    document.querySelectorAll(".etiquetas").forEach(function (grupo) {
        Array.prototype.forEach.call(grupo.children, function (s, i) { s.style.setProperty("--i", i); });
    });
    document.querySelectorAll(".pregunta").forEach(function (p) {
        p.classList.remove("animar-entrada");
        p.classList.add("animar-lateral");
    });

    // --- Carrusel: autoplay, swipe y animación al cambiar de página ---
    const track = document.getElementById("carrusel-track");
    const contC = document.querySelector(".carrusel-contenedor");
    const wrapper = document.querySelector(".carrusel-wrapper");
    const sig = document.getElementById("btn-siguiente");
    const ant = document.getElementById("btn-anterior");
    let timer = null;

    track.querySelectorAll(".proyecto-card").forEach(function (c, i) {
        c.style.setProperty("--i", i % 4);
        const img = c.querySelector("img");
        if (img) img.draggable = false;
    });

    function pasar() {
        track.classList.remove("pasando");
        void track.offsetWidth;
        track.classList.add("pasando");
    }
    contC.addEventListener("click", function (e) {
        if (e.target.closest(".flecha, .punto-proyecto")) pasar();
    });

    function avanzar() {
        if (sig.disabled) {
            const primero = document.querySelector(".punto-proyecto");
            if (primero) primero.click();
        } else {
            sig.click();
        }
    }
    function detener() { clearInterval(timer); timer = null; }
    function iniciar() { if (reducido || timer) return; timer = setInterval(avanzar, 5000); }

    contC.addEventListener("mouseenter", detener);
    contC.addEventListener("mouseleave", iniciar);
    contC.addEventListener("focusin", detener);
    contC.addEventListener("focusout", iniciar);
    document.addEventListener("visibilitychange", function () { document.hidden ? detener() : iniciar(); });
    if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { en[0].isIntersecting ? iniciar() : detener(); }, { threshold: 0.4 }).observe(contC);
    }

    let x0 = null;
    wrapper.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    wrapper.addEventListener("pointercancel", function () { x0 = null; });
    wrapper.addEventListener("pointerup", function (e) {
        if (x0 === null) return;
        const d = e.clientX - x0;
        x0 = null;
        if (Math.abs(d) > 50) { pasar(); (d < 0 ? sig : ant).click(); }
    });

    // --- Menú: "Inicio" activo arriba de todo ---
    const enlaceInicio = document.querySelector('#menu-principal a[href="#Inicio"]');
    addEventListener("scroll", function () {
        if (scrollY < 250 && enlaceInicio) {
            document.querySelectorAll("#menu-principal a").forEach(function (a) { a.removeAttribute("aria-current"); });
            enlaceInicio.setAttribute("aria-current", "location");
        }
    }, { passive: true });
});
