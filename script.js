// Google Maps erst nach aktivem Klick laden (Zwei-Klick-Lösung).
// Vorher wird keine Verbindung zu Google aufgebaut. Es werden keine Cookies gesetzt.
(function () {
  var button = document.getElementById('map-load');
  var map = document.getElementById('map');
  if (!button || !map) return;

  button.addEventListener('click', function () {
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.google.com/maps?q=Engelsteig%203%2C%2087480%20Weitnau&output=embed';
    iframe.title = 'Google Maps – schue-drechselkunst';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    map.innerHTML = '';
    map.appendChild(iframe);
  });
})();
