import { decifra } from './crypto.js';

const CHIAVE = 'socks.password';
const CHIAVE_TOKEN = 'socks.admin.token';
export const store = {
  getPassword() { try { return localStorage.getItem(CHIAVE); } catch { return null; } },
  setPassword(p) { try { localStorage.setItem(CHIAVE, p); } catch { /* storage non disponibile */ } },
  clearPassword() { try { localStorage.removeItem(CHIAVE); } catch { /* idem */ } },
  getToken() { try { return localStorage.getItem(CHIAVE_TOKEN); } catch { return null; } },
  setToken(t) { try { localStorage.setItem(CHIAVE_TOKEN, t); } catch { /* idem */ } },
  clearToken() { try { localStorage.removeItem(CHIAVE_TOKEN); } catch { /* idem */ } },
  // Uscire toglie anche il token del cassiere: la password la conosce tutta la squadra,
  // quindi da sola non deve bastare per rientrare in admin da questo telefono.
  esci() { this.clearPassword(); this.clearToken(); },
};

export async function caricaDati(password) {
  const rMeta = await fetch('data.meta.json', { cache: 'no-store' });
  const rEnc = await fetch('data.enc', { cache: 'no-store' });
  if (!rMeta.ok || !rEnc.ok) throw new Error('DATI_NON_DISPONIBILI');
  const meta = await rMeta.json();
  const dati = await decifra(await rEnc.arrayBuffer(), password, meta.kdf.iter);
  return { dati, meta };
}
