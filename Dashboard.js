import "./App.css";

function StatCard({ title, value, icon, color, onClick }) {
  return (
    <div className="stat-card clickable" onClick={onClick}>
      <div>
        <p className="stat-title">{title}</p>
        <h2>{value}</h2>
      </div>
      <div className={`stat-icon ${color}`}>{icon}</div>
    </div>
  );
}

function ActionCard({ title, desc, icon, color, onClick }) {
  return (
    <div className="action-card clickable" onClick={onClick}>
      <span className={`action-icon ${color}`}>{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function ItemRow({ item }) {
  return (
    <div className="item-row">
      <div>
        <strong>{item.name}</strong>
        <p>{item.category}</p>
      </div>
      <div className="item-right">
        <strong>₩{item.price.toLocaleString()}</strong>
        <span>수량: {item.quantity}</span>
      </div>
    </div>
  );
}

export default function Dashboard({
  items,
  totalKinds,
  totalQuantity,
  totalValue,
  onGoList,
  onGoAdd,
  onGoValue,
}) {
  return (
    <div className="container">
      <h1>물품 목록 관리</h1>
      <p className="subtitle">효율적인 재고 관리 시스템</p>

      <div className="stat-grid">
        <StatCard title="총 물품 종류" value={totalKinds} icon="📦" color="blue" />
        <StatCard title="총 수량" value={totalQuantity} icon="📋" color="green" />
        <StatCard
          title="총 가치"
          value={`₩${totalValue.toLocaleString()}`}
          icon="📈"
          color="purple"
          onClick={onGoValue}
        />
      </div>

      <div className="action-grid">
        <ActionCard
          title="목록 화면"
          desc="전체 물품 목록을 조회하고 관리합니다"
          icon="≡"
          color="blue"
          onClick={onGoList}
        />
        <ActionCard
          title="목록 등록"
          desc="새로운 물품을 등록합니다"
          icon="+"
          color="green"
          onClick={onGoAdd}
        />
      </div>

      <div className="list-card">
        <h2>최근 등록 물품</h2>
        {items.slice(-3).reverse().map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
