import { useState } from "react";
import ItemList from "./ItemList";     // 물품 추가 폼
import ItemUpdate from "./ItemUpdate"; // 수정
import "./App.css";
import "./ItemTable.css";


export default function Applistupdate({ onBack }) {
  const [mode, setMode] = useState("READ"); // READ | CREATE | UPDATE
  const [id, setId] = useState(null);

  const [items, setItems] = useState([
    { id: 1, name: "책", price: 15000, tag: "교육", count: 2 },
    { id: 2, name: "노트북", price: 60000, tag: "전자제품", count: 4 },
    { id: 3, name: "js", price: 10000, tag: "전산", count: 1 },
  ]);

  /* CREATE */
  const handleCreate = (name, price, tag, count) => {
    const newItem = {
      id: items.length + 1,
      name,
      price,
      tag,
      count,
    };
    setItems([...items, newItem]);
    setMode("READ");
  };

  /*  UPDATE  */
  const handleUpdate = (name, price, tag, count) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, name, price, tag, count } : item
      )
    );
    setMode("READ");
  };

  /*  DELETE  */
  const handleDelete = (deleteId) => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      setItems(items.filter((item) => item.id !== deleteId));
    }
  };

  /*  CREATE 화면 (물품 추가) */
  if (mode === "CREATE") {
    return (
      <ItemList
        onCreate={handleCreate}
        onBack={() => setMode("READ")}
      />
    );
  }

  /* UPDATE 화면  */
  if (mode === "UPDATE") {
    const item = items.find((i) => i.id === id);
    return (
      <ItemUpdate
        item={item}
        onUpdate={handleUpdate}
        onCancel={() => setMode("READ")}
      />
    );
  }

  /*  READ 화면 (목록)  */
  return (
    <div>
      <header className="head">
        <div className="title-area">
          <h1>물품 목록</h1>
          <p>물품들을 확인 할 수 있습니다.</p>
        </div>

        <div className="dibutton">
          <button className="btn btn-home" onClick={onBack}>
            홈
          </button>
          <button
            className="btn btn-list"
            onClick={() => setMode("CREATE")}
          >
            물품추가
          </button>
        </div>
      </header>

      <table>
        <thead>
          <tr>
            <th>순번</th>
            <th>이름</th>
            <th>가격</th>
            <th>태그</th>
            <th>수량</th>
            <th>총액</th>
            <th>수정 / 삭제</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.price}₩</td>
              <td>{item.tag}</td>
              <td>{item.count}</td>
              <td>{item.price * item.count}₩</td>
              <td>
                <button
                  onClick={() => {
                    setId(item.id);
                    setMode("UPDATE");
                  }}
                >
                  수정
                </button>
                <button onClick={() => handleDelete(item.id)}>
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
