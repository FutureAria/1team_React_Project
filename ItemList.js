import { useState } from "react";
import "./ItemList.css";

export default function ItemList({ onCreate, onCancel }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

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

    onCreate({
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    });
  };

  return (
    <div className="box">
      <h2>물품 등록</h2>

      <form onSubmit={handleSubmit}>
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

        <button className="btn btn-update" type="submit">등록</button>
        <button className="btn btn-cancle" type="button" onClick={onCancel}>
          취소
        </button>
      </form>
    </div>
  );
}
