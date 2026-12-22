/* 1. If a picture has not been uploaded yet, show a box naming the file it needs. */
document.addEventListener('error', function (event) {
  var img = event.target;
  if (img.tagName !== 'IMG') return;
  if (img.dataset.fallback) {            // try the backup picture first
    img.src = img.dataset.fallback;
    delete img.dataset.fallback;
    return;
  }
  var box = document.createElement('div');
  box.className = img.className + ' missing';
  box.style.cssText = img.style.cssText;
  box.textContent = 'Add ' + img.getAttribute('src');
  img.replaceWith(box);
}, true);

/* 2. The photo slideshow on the home page. */
document.addEventListener('DOMContentLoaded', function () {
  var show = document.querySelector('.slideshow');
  if (show) {
    var now = 0;
    var playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pause = show.querySelector('.pause');
    function go(step) {
      var slides = show.querySelectorAll('.slide');
      slides[now].classList.remove('on');
      now = (now + step + slides.length) % slides.length;
      slides[now].classList.add('on');
    }
    function label() {
      pause.textContent = playing ? '❚❚' : '▶';
      pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    }
    show.querySelector('.prev').onclick = function () { go(-1); };
    show.querySelector('.next').onclick = function () { go(1); };
    pause.onclick = function () { playing = !playing; label(); };
    label();
    setInterval(function () { if (playing) go(1); }, 4000);
  }

  /* 3. The sample contract shows up by itself once files/doula-contract.pdf is uploaded. */
  var contract = document.querySelector('.pdf');
  if (contract) {
    var file = 'files/doula-contract.pdf';
    fetch(file, { method: 'HEAD' }).then(function (reply) {
      if (!reply.ok) return;
      contract.innerHTML = '<iframe src="' + file + '" title="Sample doula contract"></iframe>' +
        '<p class="center"><a href="' + file + '">Open the sample contract</a></p>';
    }).catch(function () {});
  }
});
