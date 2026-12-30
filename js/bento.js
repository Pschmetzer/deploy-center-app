// A link to a card of the home page (#prs, #safe …) opens its details.
(function () {
  function open() {
    var t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var card = t && t.closest('.bento > article');
    if (!card) return;
    card.querySelector('details').open = true;
    t.scrollIntoView();
  }
  addEventListener('hashchange', open);
  open();
})();
