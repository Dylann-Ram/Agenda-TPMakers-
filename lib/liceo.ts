
import { LICEOS, type Liceo } from "@/config/liceos";

export function getLiceoPorDominio(dominio?: string | null): Liceo | null {
    if (!dominio) 
        return null;
    const normalizado = dominio.trim().toLowerCase();
    return LICEOS.find((liceo) => liceo.dominio === normalizado) ?? null;
}

export function getLiceoPorEmail(email?: string | null): Liceo | null {
    if (!email)
        return null;

    const limpio = email.trim().toLowerCase();
    const Arroba = limpio.lastIndexOf('@');

    if (Arroba === -1 || Arroba === limpio.length - 1)
        return null;

    const dominio = limpio.slice(Arroba + 1);
    return getLiceoPorDominio(dominio);
}