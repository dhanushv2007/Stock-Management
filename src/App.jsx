import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { db, auth } from "./firebase";
import AddProduct from "./components/AddProduct";
import StockTable from "./components/StockTable";
import GeminiAssistant from "./components/GeminiAssistant";
import Login from "./components/Login";

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showLowOnly, setShowLowOnly] = useState(false);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProducts(items);
    });
    return () => unsubscribe();
  }, [user]);

  if (authLoading) {
    return <div style={{ padding: 40, textAlign: "center" }}>Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  const totalProducts = products.length;
  const lowStockCount = products.filter(
    (p) => Number(p.quantity) <= Number(p.minStockLevel)
  ).length;
  const totalValue = products.reduce(
    (sum, p) => sum + Number(p.quantity || 0) * Number(p.unitPrice || 0),
    0
  );

  const filteredProducts = products.filter((p) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (p.name || "").toLowerCase().includes(term) ||
      (p.category || "").toLowerCase().includes(term) ||
      (p.supplier || "").toLowerCase().includes(term);
    const isLow = Number(p.quantity) <= Number(p.minStockLevel);
    return matchesSearch && (!showLowOnly || isLow);
  });

  const cardStyle = {
    background: "#ffffff",
    padding: "16px 20px",
    borderRadius: 10,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    flex: "1 1 200px",
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 24, fontFamily: "system-ui, sans-serif", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ margin: 0 }}>Shop Stock Management System</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 13, color: "#6b7280" }}>{user.email}</span>
          <button onClick={() => signOut(auth)} style={{ background: "#dc2626" }}>
            Sign Out
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>Total Products</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, color: "#111827" }}>{totalProducts}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>Low Stock Alerts</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, color: lowStockCount > 0 ? "#dc2626" : "#16a34a" }}>{lowStockCount}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>Total Inventory Value</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, color: "#2563eb" }}>₹{totalValue.toLocaleString("en-IN")}</div>
        </div>
      </div>

      <AddProduct />

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", margin: "24px 0 12px" }}>
        <input
          type="text"
          placeholder="Search by name, category, or supplier..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: "1 1 260px" }}
        />
        <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: "#374151", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={showLowOnly}
            onChange={(e) => setShowLowOnly(e.target.checked)}
          />
          Show low stock only
        </label>
      </div>

      <StockTable products={filteredProducts} />
      <GeminiAssistant products={products} />
    </div>
  );
}