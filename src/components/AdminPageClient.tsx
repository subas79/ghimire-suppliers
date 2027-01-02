"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  productCategories,
  type ProductCategory,
  type ProductItem,
} from "@/data/catalog";
import {
  clearCatalogOverrides,
  getMergedCategories,
  getMergedProducts,
  loadCatalogOverrides,
  saveCatalogOverrides,
  type CatalogOverrides,
} from "@/utils/catalogStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const ADMIN_ID = "ghimiresuppliersadmin";
const ADMIN_PASS = "ghimire@suppliers";
const SESSION_KEY = "ghimire_admin_auth";

export function AdminPageClient() {
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  });
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  const [overrides, setOverrides] = useState<CatalogOverrides>(() =>
    loadCatalogOverrides()
  );
  const [activeTab, setActiveTab] = useState<"prices" | "add-product" | "add-category">("prices");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  // Add Product form state
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState(
    productCategories[0]?.id ?? "grocery-kitchen"
  );
  const [newProdSubgroup, setNewProdSubgroup] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdNote, setNewProdNote] = useState("");

  // Add Category form state
  const [newCatTitle, setNewCatTitle] = useState("");
  const [newCatShortLabel, setNewCatShortLabel] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  const mergedCategories = useMemo(
    () => getMergedCategories(overrides),
    [overrides]
  );
  const mergedProducts = useMemo(
    () => getMergedProducts(overrides),
    [overrides]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mergedProducts;
    return mergedProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subgroup.toLowerCase().includes(q) ||
        p.categoryId.toLowerCase().includes(q)
    );
  }, [mergedProducts, searchQuery]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginId.trim() === ADMIN_ID && loginPass === ADMIN_PASS) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid admin ID or password.");
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setAuthenticated(false);
    setLoginId("");
    setLoginPass("");
  };

  const handlePriceChange = (id: string, value: string) => {
    const next: CatalogOverrides = {
      ...overrides,
      priceOverrides: {
        ...overrides.priceOverrides,
        [id]: value,
      },
    };
    setOverrides(next);
    saveCatalogOverrides(next);
    setStatusMessage("Price updated in browser storage.");
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const slug = newProdName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const id = `custom-${slug}-${Date.now().toString().slice(-4)}`;
    const cat = mergedCategories.find((c) => c.id === newProdCategory);

    const newItem: ProductItem = {
      id,
      name: newProdName.trim(),
      categoryId: newProdCategory,
      subgroup: newProdSubgroup.trim() || "Wholesale",
      note: newProdNote.trim() || undefined,
      price: newProdPrice.trim() || undefined,
      image: cat?.image ?? "/images/categories/custom-sourcing.jpg",
      imageAlt: `${newProdName.trim()} wholesale supply`,
    };

    const next: CatalogOverrides = {
      ...overrides,
      addedProducts: [newItem, ...overrides.addedProducts],
    };
    setOverrides(next);
    saveCatalogOverrides(next);
    setNewProdName("");
    setNewProdSubgroup("");
    setNewProdPrice("");
    setNewProdNote("");
    setStatusMessage(`Added "${newItem.name}" to ${cat?.shortLabel ?? newProdCategory}.`);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatTitle.trim()) return;

    const id = newCatTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newCat: ProductCategory = {
      id,
      title: newCatTitle.trim(),
      shortLabel: newCatShortLabel.trim() || newCatTitle.trim(),
      shortDescription:
        newCatDesc.trim() || "Wholesale hospitality supplies.",
      overview: newCatDesc.trim() || "Wholesale hospitality supplies.",
      items: [],
      idealFor: ["Hotels & Resorts", "Restaurants"],
      image: "/images/categories/custom-sourcing.jpg",
      imageAlt: newCatTitle.trim(),
    };

    const next: CatalogOverrides = {
      ...overrides,
      addedCategories: [...overrides.addedCategories, newCat],
    };
    setOverrides(next);
    saveCatalogOverrides(next);
    setNewCatTitle("");
    setNewCatShortLabel("");
    setNewCatDesc("");
    setStatusMessage(`Added category "${newCat.title}".`);
  };

  const handleReset = () => {
    clearCatalogOverrides();
    setOverrides({
      priceOverrides: {},
      addedProducts: [],
      addedCategories: [],
    });
    setStatusMessage("Reset all local browser changes.");
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      categories: mergedCategories,
      products: mergedProducts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ghimire-catalog-export.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F7F9FA] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {!authenticated ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#E1E8EF] bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B45] text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h1 className="mt-4 font-display text-2xl font-bold text-[#142B45]">
                Admin Login
              </h1>
              <p className="mt-1.5 text-sm text-[#52606D]">
                Sign in to manage product prices, items, and categories.
              </p>

              {loginError && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {loginError}
                </p>
              )}

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-id"
                    className="block text-sm font-semibold text-[#142B45]"
                  >
                    Admin ID
                  </label>
                  <input
                    id="admin-id"
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="Enter admin ID"
                    className="mt-1.5 block w-full rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-3.5 py-2.5 text-sm text-[#202B36] focus:border-[#21865B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-pass"
                    className="block text-sm font-semibold text-[#142B45]"
                  >
                    Password
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter password"
                    className="mt-1.5 block w-full rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-3.5 py-2.5 text-sm text-[#202B36] focus:border-[#21865B] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#21865B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#196B48] cursor-pointer"
                >
                  Sign In
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 rounded-2xl border border-[#E1E8EF] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold text-[#142B45]">
                    Catalog Admin Dashboard
                  </h1>
                  <p className="mt-1 text-xs text-[#52606D]">
                    Note: Without a backend, edits save to this browser&apos;s{" "}
                    <code>localStorage</code>. Use{" "}
                    <strong>Export JSON</strong> to save changes for
                    production deployment.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B45] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0E1F33] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1E8EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#52606D] hover:text-[#142B45] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>

              {statusMessage && (
                <div className="flex items-center justify-between rounded-xl border border-[#21865B]/30 bg-emerald-50 px-4 py-3 text-sm text-[#142B45]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21865B]" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                  <Link
                    href="/products"
                    className="text-xs font-semibold text-[#21865B] underline"
                  >
                    View Products Page
                  </Link>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("prices")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
                    activeTab === "prices"
                      ? "bg-[#142B45] text-white"
                      : "bg-white border border-[#E1E8EF] text-[#202B36]"
                  }`}
                >
                  Update Prices ({mergedProducts.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("add-product")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
                    activeTab === "add-product"
                      ? "bg-[#21865B] text-white"
                      : "bg-white border border-[#E1E8EF] text-[#202B36]"
                  }`}
                >
                  + Add Product
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("add-category")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
                    activeTab === "add-category"
                      ? "bg-[#21865B] text-white"
                      : "bg-white border border-[#E1E8EF] text-[#202B36]"
                  }`}
                >
                  + Add Category ({mergedCategories.length})
                </button>
              </div>

              {activeTab === "prices" && (
                <div className="rounded-2xl border border-[#E1E8EF] bg-white p-6">
                  <div className="relative mb-5 max-w-md">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search product to update price..."
                      className="block w-full rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] py-2.5 pl-10 pr-4 text-sm focus:border-[#21865B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="max-h-[520px] divide-y divide-[#E1E8EF] overflow-y-auto">
                    {filteredProducts.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#142B45]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#52606D]">
                            {item.subgroup} • {item.categoryId}
                          </p>
                        </div>
                        <input
                          type="text"
                          value={item.price ?? ""}
                          onChange={(e) =>
                            handlePriceChange(item.id, e.target.value)
                          }
                          placeholder="e.g., Rs. 250"
                          className="w-full sm:w-40 rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-3 py-1.5 text-sm font-semibold text-[#142B45] focus:border-[#21865B] focus:bg-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "add-product" && (
                <form
                  onSubmit={handleAddProduct}
                  className="rounded-2xl border border-[#E1E8EF] bg-white p-6 space-y-4 max-w-xl"
                >
                  <h2 className="font-display text-lg font-bold text-[#142B45]">
                    Add New Product
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="e.g., Basmati Rice (25 kg)"
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Category *
                    </label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    >
                      {mergedCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-[#142B45]">
                        Subgroup / Pack Size
                      </label>
                      <input
                        type="text"
                        value={newProdSubgroup}
                        onChange={(e) => setNewProdSubgroup(e.target.value)}
                        placeholder="e.g., Rice & Daal"
                        className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#142B45]">
                        Rate (Price)
                      </label>
                      <input
                        type="text"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        placeholder="e.g., Rs. 2,850"
                        className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Note (optional)
                    </label>
                    <input
                      type="text"
                      value={newProdNote}
                      onChange={(e) => setNewProdNote(e.target.value)}
                      placeholder="e.g., Pack size: 25 kg"
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#196B48] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Product</span>
                  </button>
                </form>
              )}

              {activeTab === "add-category" && (
                <form
                  onSubmit={handleAddCategory}
                  className="rounded-2xl border border-[#E1E8EF] bg-white p-6 space-y-4 max-w-xl"
                >
                  <h2 className="font-display text-lg font-bold text-[#142B45]">
                    Add New Category
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Category Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newCatTitle}
                      onChange={(e) => setNewCatTitle(e.target.value)}
                      placeholder="e.g., Bakery & Confectionery"
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Short Label
                    </label>
                    <input
                      type="text"
                      value={newCatShortLabel}
                      onChange={(e) => setNewCatShortLabel(e.target.value)}
                      placeholder="e.g., Bakery"
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#142B45]">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      placeholder="Short category description..."
                      className="mt-1 block w-full rounded-lg border border-[#E1E8EF] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#196B48] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Category</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
