class CookieService {
  set(name, value, days = 7) {
    const expires = new Date(Date.now() + days * 86400000).toUTCString();
    const storedValue = typeof value === "string" ? value : JSON.stringify(value);
    document.cookie = `${name}=${encodeURIComponent(storedValue)}; expires=${expires}; path=/`;
  }

  get(name) {
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    if (!match || !match[2]) return null;

    const value = decodeURIComponent(match[2]);
    if (value === "undefined" || value === "") return null;

    try {
      return JSON.parse(value); // si c’est un objet JSON
    } catch {
      return value; // si c’est une simple string (ex: token)
    }
  }

  remove(name) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

export default new CookieService();
