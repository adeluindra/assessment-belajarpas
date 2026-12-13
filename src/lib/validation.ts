export function validateName(value: string): string {
  const name = value.trim();
  if (!name) return "Nama lengkap wajib diisi.";
  if (name.length < 2) return "Nama minimal 2 karakter.";
  return "";
}

export function validateEmail(value: string): string {
  const email = value.trim();
  if (!email) return "Alamat email wajib diisi.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "Format email tidak valid. Contoh: nama@email.com";
  }
  return "";
}