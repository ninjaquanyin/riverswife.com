/* 1. Pictures work as .jpg or .png (or .jpeg / .webp), whichever was uploaded.
      If none is found, show a box naming the file that is needed. */
var ENDINGS = ['.jpg', '.png', '.jpeg', '.webp', '.JPG', '.PNG', '.JPEG', '.jpg.png', '.png.jpg'];

function otherNames(path) {
  var base = path.replace(/\.[a-z]+$/i, '');
  return ENDINGS.map(function (end) { return base + end; })
    .filter(function (name) { return name !== path; });
}

document.addEventListener('error', function (event) {
  var img = event.target;
  if (img.tagName !== 'IMG') return;
  if (!img.wanted) {                     // first miss: remember the name, line up the others
    img.wanted = img.getAttribute('src');
    img.toTry = otherNames(img.wanted);
    if (img.dataset.fallback) {          // then the backup picture, if there is one
      img.toTry = img.toTry.concat(img.dataset.fallback, otherNames(img.dataset.fallback));
    }
  }
  if (img.toTry.length) {
    img.src = img.toTry.shift();
    return;
  }
  var box = document.createElement('div');
  box.className = img.className + ' missing';
  box.style.cssText = img.style.cssText;
  box.textContent = 'Add ' + img.wanted;
  img.replaceWith(box);
}, true);

/* The still picture behind the top video gets the same treatment. */
document.addEventListener('DOMContentLoaded', function () {
  var video = document.querySelector('video[poster]');
  if (!video) return;
  var names = [video.getAttribute('poster')].concat(otherNames(video.getAttribute('poster')));
  (function next() {
    if (!names.length) return;
    var test = new Image(), name = names.shift();
    test.onload = function () { if (video.getAttribute('poster') !== name) video.poster = name; };
    test.onerror = next;
    test.src = name;
  })();
});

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
