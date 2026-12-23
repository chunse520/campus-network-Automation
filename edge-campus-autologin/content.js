(() => {
  'use strict';
  if (location.pathname === '/srun_portal_success') {
    const current = new URL(location.href);
    if (current.searchParams.get('campus_autoclose') !== '1') return;
    let checks = 0;
    const successTimer = setInterval(() => {
      checks += 1;
      if (document.querySelector('#logout')) {
        clearInterval(successTimer);
        chrome.runtime.sendMessage({ type: 'campus-authenticated-success' });
      } else if (checks >= 40) {
        clearInterval(successTimer);
      }
    }, 500);
    return;
  }
  const key = 'campusPortalAutoLoginAttempted';
  if (sessionStorage.getItem(key) === '1') return;
  const current = new URL(location.href);
  if (current.searchParams.get('campus_autoclose') !== '1') return;

  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const username = document.querySelector('#username');
    const password = document.querySelector('#password');
    const button = document.querySelector('#login-account');
    if (username && password && button && username.value.trim() && password.value) {
      sessionStorage.setItem(key, '1');
      clearInterval(timer);
      button.click();
      return;
    }
    if (tries >= 60) clearInterval(timer);
  }, 500);
})();
