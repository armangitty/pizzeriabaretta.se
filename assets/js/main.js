(function () {
  const body = document.body;
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const menuRoot = document.querySelector("[data-menu]");
  if (menuRoot && window.BARETTA_MENU) {
    renderMenu(menuRoot, window.BARETTA_MENU);
  }

  const sizeRoot = document.querySelector("[data-sizes]");
  if (sizeRoot && window.BARETTA_MENU) {
    sizeRoot.innerHTML = window.BARETTA_MENU.sizes
      .map(
        (p) =>
          `<span class="protein-chip">${p.name} <strong>${p.price}</strong></span>`
      )
      .join("");
  }

  const menuNavLinks = document.querySelectorAll(".menu-nav a");
  if (menuNavLinks.length && "IntersectionObserver" in window) {
    const sections = [...menuNavLinks]
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          menuNavLinks.forEach((a) => a.classList.remove("is-active"));
          const active = document.querySelector(
            `.menu-nav a[href="#${entry.target.id}"]`
          );
          if (active) active.classList.add("is-active");
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));
  }

  function itemPrice(item) {
    if (!item.price) return "";
    const family = item.family
      ? `<small>Familj ${item.family}</small>`
      : "";
    return `<div class="menu-price">${item.price}${family}</div>`;
  }

  function renderMenu(root, data) {
    const nav = document.querySelector("[data-menu-nav]");
    if (nav) {
      nav.innerHTML = data.sections
        .map((s) => `<a href="#${s.id}">${s.title}</a>`)
        .join("");
    }

    root.innerHTML = data.sections
      .map((section) => {
        const items = section.items
          .map((item) => {
            const badges = [
              item.lunch ? `<span class="badge">Lunch</span>` : "",
              item.badge ? `<span class="badge">${item.badge}</span>` : "",
            ].join("");

            return `
            <li class="menu-item">
              <span class="menu-num">${item.num || ""}</span>
              <div>
                <div class="menu-item-top">
                  <h3>${item.name}</h3>
                  ${badges}
                </div>
                <p>${item.desc || ""}</p>
              </div>
              ${itemPrice(item)}
            </li>`;
          })
          .join("");

        return `
        <section class="menu-section" id="${section.id}">
          <div class="wrap">
            <div class="menu-section-head">
              <div class="menu-section-visual">
                <img src="${section.image}" alt="${section.title}" loading="lazy" />
              </div>
              <div>
                <p class="section-kicker">Meny</p>
                <h2 class="section-title">${section.title}</h2>
                ${
                  section.note
                    ? `<p class="menu-section-note">${section.note}</p>`
                    : ""
                }
              </div>
            </div>
            <ul class="menu-list">${items}</ul>
          </div>
        </section>`;
      })
      .join("");

    const items = root.querySelectorAll(".menu-item");
    if ("IntersectionObserver" in window) {
      const itemIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              itemIo.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      items.forEach((item) => itemIo.observe(item));
    } else {
      items.forEach((item) => item.classList.add("is-visible"));
    }
  }
})();
