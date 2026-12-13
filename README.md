<div align="center">

# 🏭 ERP Inventory Flow & Systems Analysis Blueprint
### EOQ Supply-Chain Optimization, ABC Pareto Classification & UML/ERD Architecture
*KOBİ ERP Stok Optimizasyonu (EOQ / ROP / ABC Analizi) ve Sistem Analizi & Tasarımı Mimarisi*

<p align="center">
  <img src="https://img.shields.io/badge/ERP_CORE-NODE.JS_ESM-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/SYSTEMS_ANALYSIS-UML_%26_ERD-0284C7?style=for-the-badge" alt="UML & ERD" />
  <img src="https://img.shields.io/badge/OPERATIONS-EOQ_%7C_ROP_%7C_ABC-7C3AED?style=for-the-badge" alt="EOQ ROP ABC" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

</div>

---

## 🎯 Overview / Sistem Özeti

**🇬🇧 English:**  
**ERP Inventory Flow** combines **Operations Management mathematics** with formal **MIS Systems Analysis & Design**. It automates **ABC Pareto inventory classification**, computes optimal replenishment sizes via the **Wilson EOQ (Economic Order Quantity)** formula, monitors **Reorder Points (ROP)**, and triggers automated Purchase Requisitions (`AUTO_PR_TRIGGERED`).

**🇹🇷 Türkçe:**  
**ERP Inventory Flow**, Yönetim Bilişim Sistemleri'nin **Kurumsal Kaynak Planlaması (ERP)**, **Üretim/Tedarik Zinciri Yönetimi** ve **Sistem Analizi ve Tasarımı** disiplinlerini tek bir çalışır yazılım mimarisinde birleştirir. Ürünleri yıllık tüketim değerine göre **ABC Pareto** sınıflarına ayırır, **Ekonomik Sipariş Miktarı (EOQ)** ve **Yeniden Sipariş Noktası (ROP)** hesaplayarak kritik stok altına düşen kalemler için otomatik satınalma talebi üretir.

---

## 📐 Quantitative Operations Formulas / Matematiksel Modeller

- **Economic Order Quantity (Ekonomik Sipariş Miktarı):**
  $$EOQ = \sqrt{\frac{2 \cdot D \cdot S}{H}}$$
- **Reorder Point (Yeniden Sipariş Noktası):**
  $$ROP = (d \times L) + SS$$

*(Where $D$ = Annual Demand, $S$ = Ordering Cost, $H$ = Annual Holding Cost/Unit, $d$ = Daily Demand, $L$ = Lead Time in Days, $SS$ = Safety Stock.)*

---

## 🗄️ Entity-Relationship Blueprint (ERD) / Veri Modeli

```mermaid
erDiagram
    SUPPLIER ||--o{ PURCHASE_REQUISITION : fulfills
    SKU_ITEM ||--o{ INVENTORY_LEDGER : tracks
    SKU_ITEM ||--o{ PURCHASE_REQUISITION : triggers

    SKU_ITEM {
        string sku PK
        string name
        string abc_class
        float unit_cost
        int on_hand_qty
        int reorder_point
        int eoq_qty
    }
    PURCHASE_REQUISITION {
        string pr_id PK
        string sku FK
        string supplier_id FK
        int ordered_qty
        string workflow_state
        datetime created_at
    }
    INVENTORY_LEDGER {
        string movement_id PK
        string sku FK
        string movement_type
        int delta_qty
        datetime recorded_at
    }
```

---

## 🔄 Procurement State Lifecycle / Satınalma Süreç Diyagramı

```mermaid
stateDiagram-v2
    [*] --> StockHealthy
    StockHealthy --> AutoPRTriggered: onHandQty <= ROP
    AutoPRTriggered --> ApprovedPO: Manager Approval (Class A/B) or Auto-Approve (Class C)
    ApprovedPO --> GoodsReceiptQC: Supplier Dispatch & Warehouse Inspection
    GoodsReceiptQC --> StockHealthy: Atomic Inventory Ledger Update
```

---

## 📁 Repository Structure / Dosya Yapısı

```text
erp-inventory-flow/
├── src/
│   └── erpEngine.mjs         # EOQ, ROP, ABC Pareto classifier & auto-PR engine
├── tests/
│   └── erpEngine.test.mjs    # Automated operations & workflow assertions
├── package.json
├── LICENSE
└── README.md
```

---

## 🚀 Quick Start / Kurulum ve Test

```bash
git clone https://github.com/caysukran/erp-inventory-flow.git
cd erp-inventory-flow

# Run automated unit tests
npm test

# Execute live ABC + EOQ procurement report
npm start
```

---

## 👩‍💻 Author / Geliştirici

**Şükran Çay** — Management Information Systems (MIS) · [@caysukran](https://github.com/caysukran)
