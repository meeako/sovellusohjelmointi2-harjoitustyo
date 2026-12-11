export default function alkukirjain(merkkijono : string): string {
    return(merkkijono.charAt(0).toUpperCase() + merkkijono.slice(1));
}