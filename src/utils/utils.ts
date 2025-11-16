export function formatDateTime(date: Date) {
    // YYYY-MM-DD HH:MM:SS
    return date.toISOString().slice(0, 19).replace("T", " ");
}

export function formatDateOnly(date: Date) {
    const pad = (n: number) => n.toString().padStart(2, "0");

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());

    return `${year}-${month}-${day} 00:00:00`;
}

export function formatUploadDate() {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, "0");

    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
           `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}
