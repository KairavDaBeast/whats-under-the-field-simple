// The only script on the page: the year buttons under the aerial photo in Panel 2.
// Clicking a year swaps the photo and shows the note for that year.

var photo = document.getElementById('year-photo');
var buttons = document.querySelectorAll('.year-buttons button');
var notes = document.querySelectorAll('.year-note');

var altText = {
  '1936': '1936 aerial photo: rail yards and open ground where the stadium stands today',
  '1998': '1998 aerial photo: the Kingdome and its parking lots',
  '2000': '2000 aerial photo: the Kingdome gone and the stadium site under construction',
  '2002': '2002 aerial photo: the new stadium',
  '2025': '2025 aerial photo: Lumen Field and new buildings north of it'
};

function showYear(year) {
  photo.src = 'img/aerial/' + year + '.jpg';
  photo.alt = altText[year];
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.toggle('on', buttons[i].dataset.year === year);
  }
  for (var j = 0; j < notes.length; j++) {
    notes[j].hidden = notes[j].dataset.year !== year;
  }
}

for (var k = 0; k < buttons.length; k++) {
  buttons[k].addEventListener('click', function () {
    showYear(this.dataset.year);
  });
}
