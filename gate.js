/* Simple login screen for the IBS study pages (GitHub Pages has no server-side login).
   Asks once for a password, compares a SHA-256 hash, and remembers the
   success in localStorage. It keeps casual visitors out; it is not real security. */
(() => {
  const HASH = 'e9188112220c806a1309b02991ef04328bb1f2497a042db6c51290353f26f26b';
  const STORE = 'ibs-login-v1';
  const root = document.documentElement;
  let ok = false;
  try { ok = localStorage.getItem(STORE) === HASH; } catch (e) {}
  if (ok) return;
  root.classList.add('ibs-locked');

  const T = {
    en: ['IBS exam preparation', 'Enter the password your classmate shared.', '', 'Password', 'Log in', 'Wrong password.'],
    tr: ['IBS sınav hazırlığı', 'Arkadaşının paylaştığı şifreyi gir.', '', 'Şifre', 'Giriş', 'Şifre yanlış.'],
    uk: ['Підготовка до іспиту IBS', 'Введіть пароль, яким поділився одногрупник.', '', 'Пароль', 'Увійти', 'Неправильний пароль.'],
    pl: ['Przygotowanie do egzaminu IBS', 'Wpisz hasło udostępnione przez kolegę z grupy.', '', 'Hasło', 'Zaloguj', 'Błędne hasło.']
  };
  let l = '';
  try { l = localStorage.getItem('ibs-lang') || ''; } catch (e) {}
  if (!T[l]) l = (navigator.language || 'en').slice(0, 2);
  const t = T[l] || T.en;

  const st = document.createElement('style');
  st.textContent = `html.ibs-locked,html.ibs-locked body{overflow:hidden!important}
#ibs-gate{position:fixed;inset:0;z-index:99999;background:#0b1433;color:#eef1ff;display:grid;place-items:center;padding:16px;font:16px/1.5 "Red Hat Text",system-ui,sans-serif}
#ibs-gate form{width:min(420px,100%);background:#141f4a;border-radius:16px;padding:24px;display:grid;gap:12px}
#ibs-gate h1{margin:0 0 4px;font:800 30px/1.1 "Red Hat Display",system-ui,sans-serif}
#ibs-gate p{margin:0 0 6px;color:#b9c0e6}
#ibs-gate label{display:grid;gap:4px;font-weight:600}
#ibs-gate input{min-height:48px;font-size:16px;border-radius:10px;border:2px solid #2b3a7a;background:#0b1433;color:#eef1ff;padding:8px 12px}
#ibs-gate input:focus,#ibs-gate button:focus{outline:3px solid #4fc1c6;outline-offset:2px}
#ibs-gate button{min-height:48px;margin-top:6px;border:0;border-radius:10px;background:#4fc1c6;color:#0b1433;font-weight:700;font-size:16px;cursor:pointer}
#ibs-gate .err{color:#ff9b87;min-height:1.5em}`;
  document.head.appendChild(st);

  const show = () => {
    const d = document.createElement('div');
    d.id = 'ibs-gate';
    d.innerHTML = '<form><h1></h1><p></p><label><span></span><input id="ibs-pass" type="password" autocomplete="current-password"></label><button type="submit"></button><div class="err" role="alert"></div></form>';
    const [h, p] = [d.querySelector('h1'), d.querySelector('p')];
    const spans = d.querySelectorAll('label span');
    h.textContent = t[0]; p.textContent = t[1]; spans[0].textContent = t[3];
    d.querySelector('button').textContent = t[4];
    d.querySelector('form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const pw = d.querySelector('#ibs-pass').value.trim();
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
      const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
      if (hex === HASH) {
        try { localStorage.setItem(STORE, HASH); } catch (e) {}
        root.classList.remove('ibs-locked'); d.remove();
      } else {
        d.querySelector('.err').textContent = t[5];
        d.querySelector('#ibs-pass').select();
      }
    });
    document.body.appendChild(d);
    d.querySelector('#ibs-pass').focus();
  };
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
