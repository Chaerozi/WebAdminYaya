export const formatCurrency = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number || 0);
};

// alias supaya kalau ada file lama pakai formatRupiah tetap aman
export const formatRupiah = formatCurrency;
