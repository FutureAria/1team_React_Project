import { FaTrashAlt } from "react-icons/fa";
import { LuNotebookPen } from "react-icons/lu";
import "./ItemTable.css";

export default function ItemTable({
  items,
  onBack,
  onCreate,
  onDelete,
  onEdit,
}) {
  const handleDelete = (id) => {
    const ok = window.confirm("정말 이 물품을 삭제하시겠습니까?");
    if (ok) onDelete(id);
  };

  return (
    <div className="item-table">
      <header className="head">
        <div className="title-area">
          <h1>물품 목록</h1>
          <p>물품들을 확인 할 수 있습니다.</p>
        </div>

        <div className="dibutton">
          <button className="btn btn-home" onClick={onBack}>
            홈
          </button>
          <button className="btn btn-list" onClick={onCreate}>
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
          {items.map((item, idx) => (
            <tr key={item.id}>
              <td>{idx + 1}</td>
              <td>{item.name}</td>
              <td>{item.price.toLocaleString()}₩</td>
              <td>{item.category}</td>
              <td>{item.quantity}</td>
              <td>{(item.price * item.quantity).toLocaleString()}₩</td>
              <td>
                <button onClick={() => onEdit(item.id)}>
                  <LuNotebookPen />
                </button>
                <button onClick={() => handleDelete(item.id)}>
                  <FaTrashAlt />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
