import React from "react";
import "./ValueDashboard.css";
import ValueTrendChart from "./ValueTrendChart";
import QuantityTrendChart from "./QuantityTrendChart";
import KPIChart from "./KPIChart";

export default function ValueDashboard({
  onBack,
  items = [],
  totalValue = 0,
}) {
  return (
    <div
      style={{
        padding: "2rem",
        background: "#e2e8f0",
        minHeight: "100vh",
      }}
    >
      {/* 뒤로가기 */}
      <button
        onClick={onBack}
        style={{
          marginBottom: "1.5rem",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          border: "none",
          background: "#475569",
          color: "white",
          cursor: "pointer",
        }}
      >
        ← 메인으로
      </button>

      {/* 헤더 */}
      <h1 className="header">물품 관리 대시보드</h1>

      {/*  KPI 영역  */}
      <div className="kpi-bar">
        <div
          className="kpi-item"
          style={{ fontSize: "1.5rem", marginLeft: "-1rem" }}
        >
          총 가치
          {/*  KPI 미니 그래프 */}
          <KPIChart totalValue={totalValue} />
        </div>

        <div
          className="kpi-item"
          style={{ fontSize: "3.5rem", marginLeft: "-1rem" }}
        >
          {totalValue.toLocaleString()}₩
        </div>
      </div>

      {/* 그래프 영역 */}
      <div className="dashboard-container">
        {/* 총 가치 추이 */}
        <div className="box">
          <div className="chart-container">
            <div className="chart-style">
              <ValueTrendChart items={items} />
            </div>
          </div>
        </div>

        {/* 수량 추이 */}
        <div className="box">
          <div className="chart-container">
            <div className="chart-style">
              <QuantityTrendChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
