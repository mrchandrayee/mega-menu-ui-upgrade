(() => {
  const status = document.getElementById("interactionStatus");
  const basicTrigger = document.querySelector(".basic-trigger");
  const basicMenu = document.getElementById("basicMega");
  const premiumTrigger = document.querySelector(".premium-trigger");
  const premiumMenu = document.getElementById("premiumMega");
  const offersTrigger = document.querySelector(".offers-trigger");

  function toggleMenu(trigger, menu) {
    const open = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("is-hidden", open);
    trigger.classList.toggle("is-open", !open);
    trigger.classList.toggle("active", !open);
  }

  basicTrigger.addEventListener("click", () => toggleMenu(basicTrigger, basicMenu));
  premiumTrigger.addEventListener("click", () => toggleMenu(premiumTrigger, premiumMenu));

  offersTrigger.addEventListener("click", () => {
    status.textContent = "Offers selected — explore the latest deals.";
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href");
      if (href === "#home" || href === "#services" || href === "#about" ||
          href === "#collections" || href === "#summer" ||
          href.startsWith("#men") || href.startsWith("#women") ||
          ["#watches","#sunglasses","#belts","#wallets","#new-arrivals","#best-sellers","#mega-sale"].includes(href)) {
        event.preventDefault();
        const label = link.textContent.trim().replace(/\s+/g, " ");
        status.textContent = `${label || "Navigation item"} selected (demo link).`;
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      [[basicTrigger,basicMenu],[premiumTrigger,premiumMenu]].forEach(([trigger,menu]) => {
        trigger.setAttribute("aria-expanded","false");
        trigger.classList.remove("is-open","active");
        menu.classList.add("is-hidden");
      });
    }
  });
})();