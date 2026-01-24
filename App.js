// App.js
import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import ItemTable from "./ItemTable";
import ItemList from "./ItemList";
import ItemUpdate from "./ItemUpdate";
import ValueDashboard from "./ValueDashboard";

const STORAGE_KEY = "inventory_items";

export default function App() {
  const [page, setPage] = useState("HOME");
  const [editId, setEditId] = useState(null);

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "의자", category: "가구", price: 250000, quantity: 10 },
          { id: 2, name: "마우스", category: "전자제품", price: 35000, quantity: 20 },
          { id: 3, name: "노트북", category: "전자제품", price: 1500000, quantity: 5 },
        ];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const totalKinds = items.length;
  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalValue = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (page === "VALUE") {
    return <ValueDashboard onBack={() => setPage("HOME")} items={items} totalValue={totalValue} />;
  }

  if (page === "LIST") {
    return (
      <ItemTable
        items={items}
        onBack={() => setPage("HOME")}
        onCreate={() => setPage("ADD")}
        onEdit={(id) => {
          setEditId(id);
          setPage("EDIT");
        }}
        onDelete={(id) => {
          if (window.confirm("정말 삭제하시겠습니까?")) {
            setItems(items.filter((i) => i.id !== id));
          }
        }}
      />
    );
  }

  // 등록은 ItemList만
  if (page === "ADD") {
    return (
      <ItemList
        onCancel={() => setPage("HOME")}
        onCreate={(item) => {
          setItems([...items, { ...item, id: Date.now() }]);
          setPage("HOME");
        }}
      />
    );
  }

  // 수정은 ItemUpdate만
  if (page === "EDIT") {
    const item = items.find((i) => i.id === editId);
    return (
      <ItemUpdate
        item={item}
        onCancel={() => setPage("HOME")}
        onUpdate={(updated) => {
          setItems(items.map((i) => (i.id === updated.id ? updated : i)));
          setPage("HOME");
        }}
      />
    );
  }

  return (
    <Dashboard
      items={items}
      totalKinds={totalKinds}
      totalQuantity={totalQuantity}
      totalValue={totalValue}
      onGoList={() => setPage("LIST")}
      onGoAdd={() => setPage("ADD")}
      onGoValue={() => setPage("VALUE")}
    />
  );
}
