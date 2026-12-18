const emailButton = document.querySelector('#email-contact');

emailButton.addEventListener('click', () => {
  const mailbox = ['mehmetali', 'akyol'].join('.');
  const host = ['gmail', 'com'].join('.');
  window.location.href = ['mailto:', mailbox, '@', host].join('');
});

emailButton.hidden = false;
