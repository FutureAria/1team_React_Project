export default function SummaryCards1team({ items, onTotalValueClick }) {
  const totalKinds = items.length;
  const totalCount = items.reduce((sum, i) => sum + i.count, 0);
  const totalValue = items.reduce((sum, i) => sum + i.price * i.count, 0);

  return (
    <>
      <div className="card">
        <div className="card-title">총 물품 종류</div>
        <div className="card-value">{totalKinds}</div>
      </div>

      <div className="card">
        <div className="card-title">총 수량</div>
        <div className="card-value">{totalCount}</div>
      </div>

      <div className="card clickable" onClick={onTotalValueClick}>
        <div className="card-title">총 가치</div>
        <div className="card-value">
          ₩{totalValue.toLocaleString()}
        </div>
      </div>
    </>
  );
}
