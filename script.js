// What's Under the Field? - the page works without this file.
// It adds four small things:
//   1. the zoom slider on the cover photo
//   2. the year slider and buttons under the aerial photo (Panel 2)
//   3. "How would you have voted?" on the ballot (Panel 1)
//   4. left and right arrow keys to move between sections, and a mark on the top bar for the section you are in
// All the words and citations are in index.html. This file only shows and hides them.

// ---------- 1. cover: zoom from the city down onto the field ----------

var zoomLevels = [
  { name: 'City', file: 'sat-city', alt: 'Seattle from above: downtown, Elliott Bay and the stadiums south of downtown' },
  { name: 'District', file: 'sat-district', alt: 'The stadium district from above, with Lumen Field in the middle' },
  { name: 'Stadium', file: 'sat-stadium', alt: 'Lumen Field from above, with its two roofs over the stands' },
  { name: 'Field', file: 'sat-field', alt: 'Straight down onto the field at Lumen Field' }
];

var zoomPhoto = document.getElementById('zoom-photo');
var zoomRange = document.getElementById('zoom-range');
var zoomLevel = document.getElementById('zoom-level');

function showZoom(step) {
  var level = zoomLevels[step];
  zoomPhoto.src = 'img/sat/' + level.file + '.jpg';
  zoomPhoto.alt = level.alt;
  zoomLevel.textContent = level.name;
  zoomRange.setAttribute('aria-valuetext', level.name);
  // The widest view is a USDA satellite photo. The three closer views are King County aerial photos.
  document.getElementById('credit-city').hidden = step !== 0;
  document.getElementById('credit-county').hidden = step === 0;
}

zoomRange.addEventListener('input', function () {
  showZoom(Number(zoomRange.value));
});
document.getElementById('zoom-control').hidden = false;

// ---------- 2. Panel 2: the same blocks from above, 1936 to 2025 ----------

var years = ['1936', '1998', '2000', '2002', '2025'];
var yearAlt = {
  '1936': '1936 aerial photo: rail yards and open ground where the stadium stands today',
  '1998': '1998 aerial photo: the Kingdome and its parking lots',
  '2000': '2000 aerial photo: the Kingdome gone and the stadium site under construction',
  '2002': '2002 aerial photo: the new stadium',
  '2025': '2025 aerial photo: Lumen Field and new buildings north of it'
};

var yearPhoto = document.getElementById('year-photo');
var yearRange = document.getElementById('year-range');
var yearButtons = document.querySelectorAll('#year-control button');
var yearNotes = document.querySelectorAll('#year-notes li');

function showYear(year) {
  yearPhoto.src = 'img/aerial/' + year + '.jpg';
  yearPhoto.alt = yearAlt[year];
  yearRange.value = years.indexOf(year);
  yearRange.setAttribute('aria-valuetext', year);
  yearButtons.forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.year === year));
  });
  yearNotes.forEach(function (note) {
    note.hidden = note.dataset.year !== year;
  });
}

yearRange.addEventListener('input', function () {
  showYear(years[Number(yearRange.value)]);
});
yearButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    showYear(button.dataset.year);
  });
});
document.getElementById('year-control').hidden = false;
showYear('1936');

// ---------- 3. Panel 1: how would you have voted? ----------

var voteButtons = document.querySelectorAll('#vote button');
var voteLines = document.querySelectorAll('#vote-line p');

voteButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    voteButtons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(other === button));
    });
    voteLines.forEach(function (line) {
      line.hidden = line.dataset.vote !== button.value;
    });
  });
});
document.getElementById('vote').hidden = false;

// ---------- 4. moving through the page ----------

var stops = ['top', 'start', 'legend', 'panel-1', 'panel-2', 'panel-3', 'panel-4', 'panel-5', 'final', 'questions', 'sources'];
var navLinks = document.querySelectorAll('.topbar ul a');

// The section the reader is in: the last one whose top edge is above the upper third of the window.
function currentStop() {
  var current = 0;
  for (var i = 0; i < stops.length; i++) {
    if (document.getElementById(stops[i]).getBoundingClientRect().top < window.innerHeight / 3) {
      current = i;
    }
  }
  return current;
}

function markNav() {
  var here = '#' + stops[currentStop()];
  navLinks.forEach(function (link) {
    if (link.getAttribute('href') === here) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', markNav, { passive: true });
window.addEventListener('hashchange', markNav);   // a link or arrow key jumped to a section
markNav();

// Left and right arrows step through the sections, for presenting.
// They are left alone inside sliders, buttons and other controls, and with Ctrl, Alt, Shift or the Windows key held.
document.addEventListener('keydown', function (event) {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest('input, button, select, textarea, summary')) return;
  var next = currentStop() + (event.key === 'ArrowRight' ? 1 : -1);
  if (next < 0 || next >= stops.length) return;
  event.preventDefault();
  location.hash = stops[next];
});
