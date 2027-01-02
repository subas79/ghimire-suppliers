import { productCategories, productDirectory } from "@/data/catalog";
import veggiesData from "@/data/veggies-rates.json";

interface VeggieRow {
  id: number;
  name: string;
  category: string;
  rate: number;
}

function escapeCsv(value: string | number): string {
  const str = String(value ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadAllProductsExcel(): void {
  const categoryTitleMap = new Map<string, string>(
    productCategories.map((c) => [c.id, c.title])
  );

  const rows: string[] = [
    ["S.N.", "Category", "Item", "Subgroup / Details", "Rate"]
      .map(escapeCsv)
      .join(","),
  ];

  let sn = 1;

  for (const item of productDirectory) {
    const catTitle = categoryTitleMap.get(item.categoryId) ?? item.categoryId;
    rows.push(
      [
        sn++,
        catTitle,
        item.name,
        item.note ? `${item.subgroup} (${item.note})` : item.subgroup,
        item.price ?? "On Inquiry",
      ]
        .map(escapeCsv)
        .join(",")
    );
  }

  for (const v of veggiesData as VeggieRow[]) {
    rows.push(
      [
        sn++,
        v.category,
        v.name,
        "Mandi Rate",
        `Rs. ${v.rate}`,
      ]
        .map(escapeCsv)
        .join(",")
    );
  }

  // UTF-8 BOM ensures Excel renders Nepali/Devanagari characters cleanly
  const csvContent = "\uFEFF" + rows.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "ghimire-suppliers-all-products.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

