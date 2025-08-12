  function toggleMenu() {
    document.getElementById('menu').classList.toggle('active');
  }

  function openSubmenu(event, submenuId) {
    if (window.innerWidth <= 768) {
      event.preventDefault();
      document.getElementById(submenuId).classList.toggle('active');
    }
  }


  function openSubmenu(id) {
  const submenu = document.getElementById(id);
  submenu.classList.toggle('active');
}

  function closeSubmenu(submenuId) {
    document.getElementById(submenuId).classList.remove('active');
  }



  // Végigmegyünk az összes h3 címen, aminek van id (szükség esetén szűrhetsz)
// Amikor linkre kattintanak, scroll után animáljuk a címkét

document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    // Ne engedjük az azonnali ugrást (ez a smooth scroll miatt)
    e.preventDefault();

    const targetId = link.getAttribute('href').substring(1);
    const targetElem = document.getElementById(targetId);
    if (!targetElem) return;

    // Scroll simán oda
    targetElem.scrollIntoView({ behavior: 'smooth' });

    // Az animációt késleltetni kell, hogy scroll után induljon
    setTimeout(() => {
      targetElem.classList.add('jump-animation');
      // Vedd le az osztályt pár száz ms múlva, hogy újra tudjon ugrani később
      setTimeout(() => {
        targetElem.classList.remove('jump-animation');
      }, 400);
    }, 700); // idő a scrollnak, kb 400 ms
  });
});
