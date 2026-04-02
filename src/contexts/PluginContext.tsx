import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Plugin {
  id: number;
  name: string;
  tagline: string;
  description: string;
  price: string;
  originalPrice: string;
  badge: string;
  badgeColor: string;
  icon: string;
  image_url?: string;
  zip_url?: string;
  stars: number;
  sales: string;
  version: string;
  features: string[];
  techSpecs: string[];
}

const mapRow = (row: any): Plugin => ({
  id: row.id,
  name: row.name,
  tagline: row.tagline,
  description: row.description,
  price: row.price,
  originalPrice: row.original_price,
  badge: row.badge,
  badgeColor: row.badge_color,
  icon: row.icon,
  image_url: row.image_url,
  zip_url: row.zip_url,
  stars: row.stars,
  sales: row.sales,
  version: row.version,
  features: row.features || [],
  techSpecs: row.tech_specs || [],
});

interface PluginContextType {
  plugins: Plugin[];
  loading: boolean;
  addPlugin: (plugin: Omit<Plugin, "id">) => Promise<void>;
  removePlugin: (id: number) => Promise<void>;
  updatePlugin: (id: number, updated: Partial<Plugin>) => Promise<void>;
}

const PluginContext = createContext<PluginContextType | undefined>(undefined);

export const PluginProvider = ({ children }: { children: ReactNode }) => {
  const [plugins, setPlugins] = useState<Plugin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/plugins")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setPlugins(data.map(mapRow));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const addPlugin = async (plugin: Omit<Plugin, "id">) => {
    const res = await fetch("/api/plugins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: plugin.name,
        tagline: plugin.tagline,
        description: plugin.description,
        price: plugin.price,
        original_price: plugin.originalPrice,
        badge: plugin.badge,
        badge_color: plugin.badgeColor,
        icon: plugin.icon,
        image_url: plugin.image_url,
        zip_url: plugin.zip_url,
        stars: plugin.stars,
        sales: plugin.sales,
        version: plugin.version,
        features: plugin.features,
        tech_specs: plugin.techSpecs,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setPlugins((prev) => [mapRow(data), ...prev]);
    }
  };

  const removePlugin = async (id: number) => {
    const res = await fetch(`/api/plugins/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPlugins((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const updatePlugin = async (id: number, updated: Partial<Plugin>) => {
    const dbFields: any = {};
    if (updated.name !== undefined) dbFields.name = updated.name;
    if (updated.tagline !== undefined) dbFields.tagline = updated.tagline;
    if (updated.description !== undefined) dbFields.description = updated.description;
    if (updated.price !== undefined) dbFields.price = updated.price;
    if (updated.originalPrice !== undefined) dbFields.original_price = updated.originalPrice;
    if (updated.badge !== undefined) dbFields.badge = updated.badge;
    if (updated.badgeColor !== undefined) dbFields.badge_color = updated.badgeColor;
    if (updated.icon !== undefined) dbFields.icon = updated.icon;
    if (updated.image_url !== undefined) dbFields.image_url = updated.image_url;
    if (updated.zip_url !== undefined) dbFields.zip_url = updated.zip_url;
    if (updated.stars !== undefined) dbFields.stars = updated.stars;
    if (updated.sales !== undefined) dbFields.sales = updated.sales;
    if (updated.version !== undefined) dbFields.version = updated.version;
    if (updated.features !== undefined) dbFields.features = updated.features;
    if (updated.techSpecs !== undefined) dbFields.tech_specs = updated.techSpecs;

    const res = await fetch(`/api/plugins/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dbFields),
    });
    if (res.ok) {
      setPlugins((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    }
  };

  return (
    <PluginContext.Provider value={{ plugins, loading, addPlugin, removePlugin, updatePlugin }}>
      {children}
    </PluginContext.Provider>
  );
};

export const usePlugins = () => {
  const ctx = useContext(PluginContext);
  if (!ctx) throw new Error("usePlugins must be used within PluginProvider");
  return ctx;
};
