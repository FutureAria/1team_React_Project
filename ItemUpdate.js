// ItemUpdate.js
import { useState } from "react";
import "./ItemUpdate.css";

export default function ItemUpdate({ item, onCancel, onUpdate }) {
  //
  const [name, setName] = useState(item?.name || "");
  const [category, setCategory] = useState(item?.category || "");
  const [price, setPrice] = useState(item?.price || "");
  const [quantity, setQuantity] = useState(item?.quantity || "");

  if (!item) {
    return <div className="box">잘못된 접근입니다.</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !category || price === "" || quantity === "") {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    if (price <= 0 || quantity <= 0) {
      alert("가격과 수량은 0보다 커야 합니다.");
      return;
    }

    onUpdate({
      id: item.id,
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    });
  };

  return (
    <form className="box" onSubmit={handleSubmit}>
      <h2>물품 수정</h2>

      <div className="tag">
        <label>물품명</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="tag">
        <label>카테고리</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} />
      </div>

      <div className="tag">
        <label>가격</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div className="tag">
        <label>수량</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button className="btn btn-update" type="submit">수정</button>
        <button className="btn btn-cancle" type="button" onClick={onCancel}>
          취소
        </button>
      </div>
    </form>
  );
}
