export default function Recent1team({ items }) {
  return (
    <div className="box">
      <h2>최근 등록 물품</h2>

      {items.map(item => (
        <div key={item.id} className="item-row">
          <div className="item-info">
            <div className="item-name">{item.name}</div>
            <div className="tag">{item.tag}</div>
          </div>

          <div className="item-price-info">
            <span className="item-price">
              ₩{item.price.toLocaleString()}
            </span>
            <span className="item-count">
              수량 {item.count}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
