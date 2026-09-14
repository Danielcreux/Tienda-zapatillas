/** Persistencia tolerante a bloqueos de privacidad o datos corruptos. */
export const storage = {
    get(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        } catch {
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // La tienda sigue funcionando aunque el navegador bloquee el almacenamiento.
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch {
            // Sin persistencia, el estado de la sesión sigue siendo válido.
        }
    }
};
