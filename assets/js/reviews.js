(function () {
  var n = 5, last = -1, i;
  try { last = parseInt(localStorage.getItem("atlys-rv"), 10); } catch (e) {}
  i = Math.floor(Math.random() * (n - 1));
  if (!(last >= 0 && last < n)) i = Math.floor(Math.random() * n);
  else if (i >= last) i++;
  try { localStorage.setItem("atlys-rv", String(i)); } catch (e) {}
  document.documentElement.setAttribute("data-rv", String(i));
})();
