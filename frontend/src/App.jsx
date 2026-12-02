import { useState } from "react";
import "./styles.css";

const Icon = ({ name, size = 24, stroke = 2, className = "" }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };
  const paths = {
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a5 5 0 0 1 10 0v1M16 11a3 3 0 1 0-1-5.8M17 14a5 5 0 0 1 4 5v1" />
      </>
    ),
    printer: (
      <>
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6z" />
      </>
    ),
    utensils: (
      <>
        <path d="M3 2v7M6 2v7M3 5h3M4.5 9v13M15 2v20M15 2c4 0 6 3 6 6h-6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    receipt: (
      <>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    money: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M7 10h.01M17 14h.01" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.5 10.5 0 0 1 12 4c6.5 0 10 8 10 8a18 18 0 0 1-3.1 4.1M6.2 6.2A18.2 18.2 0 0 0 2 12s3.5 8 10 8a9.8 9.8 0 0 0 4-.8" />
      </>
    ),
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8v10H3z" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
    bolt: <path d="m13 2-8 12h6l-1 8 9-13h-6z" />,
    calculator: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01" />
      </>
    ),
    report: (
      <>
        <path d="M4 3h12l4 4v14H4z" />
        <path d="M16 3v5h5M8 12h8M8 16h8M8 8h2" />
      </>
    ),
    pin: (
      <>
        <path d="M12 17v5M8 2h8l-1 7 3 3H6l3-3z" />
        <path d="M7 12h10" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    sliders: (
      <>
        <path d="M4 7h16M4 17h16M9 7a2 2 0 1 0 0 .01M15 17a2 2 0 1 0 0 .01" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="2" />
        <circle cx="6" cy="12" r="2" />
        <circle cx="18" cy="19" r="2" />
        <path d="m8 11 8-5M8 13l8 5" />
      </>
    ),
    back: <path d="M19 12H5m6 6-6-6 6-6" />,
    list: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <path d="M3 6h.01M3 12h.01M3 18h.01" />
      </>
    ),
    grip: (
      <>
        <path d="M5 7h14M5 12h14M5 17h14" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    scan: (
      <>
        <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
      </>
    ),
    filter: <path d="M4 5h16l-6 7v5l-4 2v-7z" />,
    tag: (
      <>
        <path d="M20 13 13 20 4 11V4h7z" />
        <circle cx="8.5" cy="8.5" r="1" />
      </>
    ),
    box: (
      <>
        <path d="m21 8-9 5-9-5 9-5zM3 8v9l9 5 9-5V8M12 13v9" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5" />
        <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5zM19 15l-.6 2.4L16 18l2.4.6L19 21l.6-2.4L22 18l-2.4-.6zM5 3l-.5 1.5L3 5l1.5.5L5 7l.5-1.5L7 5l-1.5-.5z" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 11a8 8 0 1 0 2 5" />
        <path d="M20 4v7h-7" />
      </>
    ),
    more: (
      <>
        <circle cx="12" cy="5" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="19" r="1" fill="currentColor" />
      </>
    ),
    pin: (
      <>
        <path d="M14 4c0 3 2 5 4 6v2H6v-2c2-1 4-3 4-6M9 4h6M12 12v8" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
};

const products = [
  {
    name: "Hot Coffee Small",
    category: "Hot Coffee",
    price: "10.00",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Hot Chocolate Coffee",
    category: "Hot Coffee",
    price: "25.00",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Hot Coffee",
    category: "Hot Coffee",
    price: "20.00",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Rose Tea",
    category: "Tea",
    price: "25.00",
    image:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Normal Tea",
    category: "Tea",
    price: "15.00",
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Cold Coffee",
    category: "Cold Coffee",
    price: "35.00",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
  },
];

const orders = [
  { id: "000027", time: "54m ago", amount: "65.00" },
  { id: "000026", time: "1h ago", amount: "20.00" },
  { id: "000025", time: "1h ago", amount: "130.00" },
  { id: "000024", time: "2h ago", amount: "75.00" },
];

function OrderCard({ order }) {
  return (
    <article className="order-card">
      <div className="order-main">
        <span className="receipt-icon">
          <Icon name="receipt" size={27} />
        </span>
        <div className="order-number">#{order.id}</div>
        <div className="order-chips">
          <span className="chip">
            <Icon name="clock" size={15} /> {order.time}
          </span>
          <span className="chip">
            <Icon name="utensils" size={16} /> Takeaway
          </span>
        </div>
      </div>
      <div className="order-meta">
        <span>Created by Owner</span>
        <span>
          Total Amount: <b>₹ {order.amount}</b>
        </span>
      </div>
      <div className="order-actions">
        <button className="view">
          <Icon name="eye" size={20} /> View
        </button>
        <button>
          <Icon name="edit" size={20} /> Edit
        </button>
        <button className="delete">
          <Icon name="trash" size={20} /> Delete
        </button>
        <button className="print">
          <Icon name="printer" size={20} /> Print
        </button>
      </div>
    </article>
  );
}

function BottomNav({ screen, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <button
        className={screen === "dashboard" ? "active" : ""}
        onClick={() => onNavigate("dashboard")}
      >
        <Icon name="home" size={31} />
        <span>Dashboard</span>
      </button>
      <button
        className={screen === "products" ? "active" : ""}
        onClick={() => onNavigate("products")}
      >
        <Icon name="utensils" size={31} />
        <span>Product List</span>
      </button>
      <button
        className={`quick ${screen === "quick" ? "active" : ""}`}
        onClick={() => onNavigate("quick")}
      >
        <span>
          <Icon name="bolt" size={32} />
        </span>
        <em>Quick Bill</em>
      </button>
      <button className="new-order">
        <span>
          <Icon name="calculator" size={30} />
        </span>
        <em>New Order</em>
      </button>
      <button>
        <Icon name="report" size={31} />
        <span>Reports</span>
      </button>
      <button>
        <Icon name="sliders" size={31} />
        <span>More</span>
      </button>
    </nav>
  );
}

const sidebarGroups = [
  {
    title: "MAIN",
    items: [
      ["Dashboard", "home", "dashboard"],
      ["All Shortcuts", "sliders"],
      ["Plan Showcase", "report"],
    ],
  },
  {
    title: "ORDERS",
    items: [
      ["QUICK BILL", "bolt", "quick"],
      ["Qr Table Order", "utensils"],
      ["KOT Management", "receipt"],
      ["Sales List", "report"],
      ["Quotations", "edit"],
    ],
  },
  {
    title: "MENU",
    items: [
      ["Scan Menu With AI", "scan"],
      ["Category", "box"],
      ["Add Product", "box"],
      ["Product List", "tag", "products"],
    ],
  },
  {
    title: "INVENTORY",
    items: [
      ["Inventory Item Master", "box"],
      ["Inventory – Stock In", "back"],
      ["Inventory – Used", "filter"],
      ["Inventory – Audit", "report"],
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      ["Multiple Printer Connect", "printer"],
      ["QRCode Management", "sliders"],
      ["Role Permissions", "users"],
      ["Table Management", "utensils"],
      ["Staff Manage", "users"],
      ["Customer Management", "users"],
      ["Customer Marketing", "more"],
    ],
  },
  {
    title: "FINANCE",
    items: [
      ["Expense & Income", "money"],
      ["Khatabook", "report"],
    ],
  },
  { title: "TOOLS", items: [["Calculator", "calculator"]] },
  {
    title: "ACCOUNT",
    items: [
      ["Profile", "users"],
      ["Language", "menu"],
    ],
  },
  {
    title: "SUPPORT",
    items: [
      ["How To Use", "report"],
      ["Find Us On", "share"],
    ],
  },
];

function Sidebar({ onClose, onNavigate }) {
  const go = (target) => {
    if (target) onNavigate(target);
    onClose();
  };
  return (
    <div className="sidebar-overlay" onClick={onClose}>
      <aside className="sidebar" onClick={(event) => event.stopPropagation()}>
        <header className="sidebar-profile">
          <div className="sidebar-profile-actions">
            <span>
              <Icon name="users" size={37} />
            </span>
            <button onClick={onClose}>
              <Icon name="sliders" size={34} />
            </button>
          </div>
          <div className="sidebar-logo">
            <Icon name="printer" size={67} />
            <small>BILL SARTHI</small>
            <em>BILLING APP</em>
          </div>
          <h2>Hi, Ranjan kumar</h2>
          <div className="sidebar-badges">
            <span>
              <Icon name="tag" size={25} /> STARTER PLAN
            </span>
            <span>
              <Icon name="users" size={24} /> CASHIER
            </span>
          </div>
          <p>App Version: 157.0.0</p>
        </header>
        <div className="sidebar-links">
          {sidebarGroups.map((group) => (
            <section key={group.title}>
              <h3>{group.title}</h3>
              {group.items.map(([label, icon, target]) => (
                <button key={label} onClick={() => go(target)}>
                  <span>
                    <Icon name={icon} size={31} />
                  </span>
                  <b>{label}</b>
                  {label === "How To Use" && <em>GUIDE</em>}
                  <Icon name="chevron" size={32} />
                </button>
              ))}
            </section>
          ))}
        </div>
        <footer className="sidebar-footer">
          <button>
            <span>
              <Icon name="back" size={32} />
            </span>
            Logout
            <Icon name="chevron" size={33} />
          </button>
          <p>
            Crafted with <strong>♥</strong> in 🇮🇳
          </p>
        </footer>
      </aside>
    </div>
  );
}

function Dashboard({ onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [amountVisible, setAmountVisible] = useState(true);
  return (
    <main className="app-shell">
      <section className="dashboard-head">
        <header className="topbar">
          <button
            className="round-button"
            aria-label="Open menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Icon name="menu" size={31} />
          </button>
          <h1>Cashier Dashboard</h1>
          <div className="top-actions">
            <button className="round-button">
              <Icon name="users" size={28} />
            </button>
            <button className="round-button">
              <Icon name="printer" size={28} />
            </button>
          </div>
        </header>
        <div className="welcome-row">
          <span className="welcome-icon">
            <Icon name="utensils" size={30} />
          </span>
          <div>
            <p>WELCOME BACK</p>
            <h2>
              SVADBHI RESTAURANT <span>👋</span>
            </h2>
          </div>
          <Icon name="chevron" size={31} className="next" />
        </div>
        <div className="summary-card">
          <div className="summary-item">
            <span className="summary-icon blue">
              <Icon name="receipt" size={27} />
            </span>
            <div>
              <p>Today's Total Orders</p>
              <strong>27</strong>
            </div>
          </div>
          <div className="divider" />
          <div className="summary-item">
            <span className="summary-icon green">
              <Icon name="money" size={28} />
            </span>
            <div className="amount-details">
              <div className="amount-heading">
                <p>Today's Total Amount</p>
                <button
                  type="button"
                  className="amount-toggle"
                  aria-label={amountVisible ? "Hide total amount" : "Show total amount"}
                  aria-pressed={!amountVisible}
                  onClick={() => setAmountVisible((visible) => !visible)}
                >
                  <Icon name={amountVisible ? "eye" : "eyeOff"} size={20} />
                </button>
              </div>
              <strong>{amountVisible ? "₹ 4,000" : "₹ •••••"}</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="section-title">
          <div>
            <Icon name="clock" size={24} />
            <h2>Recent Orders</h2>
          </div>
          <span>27 orders</span>
        </div>
        <div className="order-list">
          {orders.map((order) => (
            <OrderCard order={order} key={order.id} />
          ))}
        </div>
      </section>
      <BottomNav screen="dashboard" onNavigate={onNavigate} />
      {sidebarOpen && (
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          onNavigate={onNavigate}
        />
      )}
    </main>
  );
}

function ProductCard({ product, onEdit }) {
  return (
    <article
      className="product-card"
      onClick={onEdit}
      role="button"
      tabIndex="0"
      onKeyDown={(event) => event.key === "Enter" && onEdit()}
    >
      <div
        className="product-photo"
        style={{ backgroundImage: `url(${product.image})` }}
      >
        <span className="product-status">
          <i /> Active
        </span>
        <button
          className="product-delete"
          aria-label={`Delete ${product.name}`}
        >
          <Icon name="trash" size={27} />
        </button>
        <div className="product-overlay">
          <h3>{product.name}</h3>
          <span>
            <Icon name="tag" size={20} /> {product.category}
          </span>
        </div>
      </div>
      <div className="product-price">
        <Icon name="money" size={27} />{" "}
        <span>
          Your Price: <b>₹ {product.price}</b>
        </span>
      </div>
    </article>
  );
}

function Products({ onNavigate }) {
  const [active, setActive] = useState(true);
  return (
    <main className="app-shell products-screen">
      <header className="products-header">
        <button
          onClick={() => onNavigate("dashboard")}
          aria-label="Back to dashboard"
        >
          <Icon name="back" size={39} />
        </button>
        <h1>Products</h1>
        <div>
          <button
            onClick={() => onNavigate("reorder")}
            aria-label="Reorder products"
          >
            <Icon name="list" size={34} />
          </button>
          <button>
            <Icon name="search" size={39} />
          </button>
        </div>
      </header>
      <section className="products-content">
        <button className="gst-banner">
          <Icon name="calculator" size={40} />
          <span>Bulk VAT / GST Update</span>
          <Icon name="chevron" size={37} />
        </button>
        <div className="ai-banner">
          <span className="scan-icon">
            <Icon name="scan" size={40} />
          </span>
          <strong>Scan Menu with AI</strong>
          <button>
            Start Scanning <Icon name="back" size={32} />
          </button>
        </div>
        <div className="product-controls">
          <div className="toggle">
            <button
              className={active ? "selected" : ""}
              onClick={() => setActive(true)}
            >
              Active
            </button>
            <button
              className={!active ? "selected" : ""}
              onClick={() => setActive(false)}
            >
              Inactive
            </button>
          </div>
          <button className="control">
            <Icon name="filter" size={37} />
            <span>
              Filter<small>Newest first</small>
            </span>
          </button>
          <button className="control">
            <Icon name="tag" size={37} />
            <span>
              Category<small>All categories</small>
            </span>
          </button>
        </div>
        <div className="products-toolbar">
          <span>
            <Icon name="box" size={32} /> Showing: 24 / 67
          </span>
          <button>
            <Icon name="plus" size={35} /> Add Product
          </button>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              onEdit={() => onNavigate("edit")}
            />
          ))}
        </div>
      </section>
      <BottomNav screen="products" onNavigate={onNavigate} />
    </main>
  );
}

function Toggle({ on = false, onChange }) {
  return (
    <button
      aria-label="Toggle option"
      className={`switch ${on ? "on" : ""}`}
      onClick={() => onChange?.(!on)}
    >
      <i />
    </button>
  );
}
function Field({ label, value, hint, textarea = false, placeholder }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {textarea ? (
        <textarea placeholder={placeholder} defaultValue={value} />
      ) : (
        <input defaultValue={value} placeholder={placeholder} />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function EditProduct({ onNavigate }) {
  const [active, setActive] = useState(true);
  const [tax, setTax] = useState(false);
  const [variants, setVariants] = useState(false);
  const [addons, setAddons] = useState(false);
  const [inventory, setInventory] = useState(false);
  return (
    <main className="edit-screen">
      <header className="edit-header">
        <button
          onClick={() => onNavigate("products")}
          aria-label="Back to products"
        >
          <Icon name="back" size={42} />
        </button>
        <h1>Edit Product</h1>
      </header>
      <form
        className="edit-content"
        onSubmit={(event) => {
          event.preventDefault();
          onNavigate("products");
        }}
      >
        <section className="edit-card category-card">
          <h2>Category</h2>
          <button type="button" className="select-field">
            Hot Coffee <Icon name="chevron" size={36} />
          </button>
        </section>
        <section className="edit-card media-card">
          <div className="card-title-row">
            <h2>Product Status</h2>
            <div className="status-control">
              <span>
                <i /> Active
              </span>
              <Toggle on={active} onChange={setActive} />
            </div>
          </div>
          <div className="edit-image" />
          <div className="image-actions">
            <button type="button" className="select-photo">
              <Icon name="upload" size={34} /> Select
            </button>
            <button type="button" className="generate">
              <Icon name="sparkles" size={34} /> AI Generate
            </button>
          </div>
          <button type="button" className="pexels">
            <Icon name="search" size={34} /> Search Pexels
          </button>
        </section>
        <section className="edit-card basic-card">
          <h2>Basic Info</h2>
          <Field label="Product Name" value="Hot Coffee Small" hint="16/30" />
          <Field
            label="Description (Optional)"
            textarea
            placeholder="E.g. Thali includes 2 rotis, dal, rice, sabzi and salad"
          />
          <Field
            label="HSN Code (Optional)"
            placeholder="Enter HSN code"
            hint="Enter up to 8 digits."
          />
          <Field label="Base Price" value="10" />
          <Field
            label="Purchase Cost per Unit"
            value="0"
            hint="Used to calculate product cost and gross profit reports."
          />
          <Field
            label="Display Order"
            value="38"
            hint="Lower numbers appear first in product lists."
          />
        </section>
        <section className="edit-card option-card">
          <div>
            <h2>Apply Tax</h2>
          </div>
          <Toggle on={tax} onChange={setTax} />
        </section>
        <section className="edit-card option-card">
          <div>
            <h2>Variants</h2>
            <p>Enable if this product has variants.</p>
          </div>
          <Toggle on={variants} onChange={setVariants} />
        </section>
        <section className="edit-card option-card">
          <div>
            <h2>Add-ons</h2>
            <p>Enable if this product has add-ons.</p>
          </div>
          <Toggle on={addons} onChange={setAddons} />
        </section>
        <section className="edit-card option-card">
          <div>
            <h2>Link Inventory</h2>
            <p>
              Enable if this product should auto-deduct stock from a linked PCS
              inventory item.
            </p>
          </div>
          <Toggle on={inventory} onChange={setInventory} />
        </section>
        <button className="update-product" type="submit">
          Update Product
        </button>
      </form>
    </main>
  );
}

const reorderProducts = [
  {
    name: "Hot Coffee",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Margherita Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Veg Pizza",
    image:
      "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Paneer Slice Pizza",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Chef Special Pizza",
    image:
      "https://images.unsplash.com/photo-1571066811602-716837d681de?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Veg Burger",
    image:
      "https://images.unsplash.com/photo-1585238342028-4bbc4823b8c5?auto=format&fit=crop&w=250&q=80",
  },
  {
    name: "Veg Cheese Burger",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=250&q=80",
  },
];

function ReorderProducts({ onNavigate }) {
  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState(reorderProducts);
  const move = (index, direction) => {
    const next = [...items];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };
  return (
    <main className="reorder-screen">
      <header className="reorder-header">
        <button
          onClick={() => onNavigate("products")}
          aria-label="Back to products"
        >
          <Icon name="back" size={42} />
        </button>
        <h1>Reorder Products</h1>
        <button className="reorder-edit" onClick={() => setEditing(!editing)}>
          <Icon name="edit" size={29} /> {editing ? "Done" : "Edit"}
        </button>
      </header>
      <section className="reorder-content">
        <div className="reorder-info">
          <strong>Product order</strong>
          <p>
            {editing
              ? "Use the arrows to change the order."
              : "Tap Edit to rearrange the order shown in menus."}
          </p>
        </div>
        <div className="reorder-list">
          {items.map((product, index) => (
            <article className="reorder-item" key={product.name}>
              <img src={product.image} alt="" />
              <div className="reorder-details">
                <h2>{product.name}</h2>
                <p>Uncategorized</p>
                <span>Active</span>
              </div>
              <div className="order-side">
                <b>Order {index + 1}</b>
                {editing ? (
                  <div className="move-buttons">
                    <button
                      onClick={() => move(index, -1)}
                      aria-label="Move product up"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => move(index, 1)}
                      aria-label="Move product down"
                    >
                      ↓
                    </button>
                  </div>
                ) : (
                  <span className="drag-handle">
                    <Icon name="grip" size={33} />
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const billItems = [
  {
    name: "Hot Coffee",
    price: 20,
    category: "Hot Coffee",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
    pinned: true,
  },
  {
    name: "Chef Special Pizza",
    price: 150,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1571066811602-716837d681de?auto=format&fit=crop&w=400&q=80",
    pinned: true,
  },
  {
    name: "French Fries",
    price: 60,
    category: "Fries",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
    pinned: true,
  },
  {
    name: "Margherita Pizza",
    price: 100,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Veg Pizza",
    price: 120,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Paneer Slice Pizza",
    price: 130,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=400&q=80",
  },
];
const billCategories = [
  "Selected",
  "All",
  "Hot Coffee",
  "Tea",
  "Pizza",
  "Sandwich",
  "Burger",
  "Momos",
  "Fries",
  "Bun",
  "Chat",
  "Cold Coffee",
  "Ice Special",
];
function QuickBill({ onNavigate }) {
  const [category, setCategory] = useState("Selected");
  const [quantities, setQuantities] = useState({});
  const [search, setSearch] = useState("");
  const [showActions, setShowActions] = useState(false);
  const [payment, setPayment] = useState("Cash");
  const updateQty = (name, change) =>
    setQuantities((previous) => ({
      ...previous,
      [name]: Math.max(0, (previous[name] || 0) + change),
    }));
  const visible = billItems.filter(
    (item) =>
      (category === "All" || category === "Selected"
        ? category === "Selected"
          ? item.pinned
          : true
        : item.category === category) &&
      item.name.toLowerCase().includes(search.toLowerCase()),
  );
  const total = billItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.name] || 0),
    0,
  );
  return (
    <main className="quick-screen">
      <header className="quick-header">
        <button onClick={() => onNavigate("dashboard")}>
          <Icon name="back" size={34} />
        </button>
        <h1>Takeaway: TakeAway 1</h1>
        <div>
          <button>
            <Icon name="refresh" size={27} />
          </button>
          <button className="quick-trash">
            <Icon name="trash" size={26} />
          </button>
          <button>
            <Icon name="more" size={28} />
          </button>
        </div>
      </header>
      <div className="quick-search">
        <label>
          <Icon name="search" size={26} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search items..."
          />
        </label>
        <button>Grid 3</button>
      </div>
      <section className="quick-main">
        <aside className="quick-categories">
          <span>Categories</span>
          {billCategories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </aside>
        <div className="bill-products">
          {visible.map((item) => (
            <article className="bill-product" key={item.name}>
              <div
                className="bill-photo"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <span className={item.pinned ? "pinned" : "unpinned"}>
                  <Icon name="pin" size={18} />
                </span>
                <b>₹ {item.price}</b>
              </div>
              <h2>{item.name}</h2>
              <div className="qty">
                <button onClick={() => updateQty(item.name, -1)}>−</button>
                <span>{quantities[item.name] || 0}</span>
                <button onClick={() => updateQty(item.name, 1)}>+</button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <footer className="quick-footer">
        <div className="quick-summary">
          <button>Customer</button>
          <button>Discount</button>
          <button>View Bill</button>
          <strong>{total.toFixed(2)}</strong>
        </div>
        <div className="quick-actions">
          <button className="save-print" onClick={() => setShowActions(true)}>
            <Icon name="printer" size={27} />
            Save & Print
          </button>
          <button>
            <Icon name="receipt" size={27} />
            Quick Save
          </button>
          <button>
            <Icon name="bolt" size={27} />
            Quick Print
          </button>
        </div>
      </footer>
      {showActions && (
        <OrderActions
          payment={payment}
          setPayment={setPayment}
          onClose={() => setShowActions(false)}
        />
      )}
    </main>
  );
}

function OrderActions({ payment, setPayment, onClose }) {
  const methods = ["Cash", "UPI", "Card", "Credit", "Split"];
  const [showSettings, setShowSettings] = useState(false);
  const keepDigits = (event) => {
    event.currentTarget.value = event.currentTarget.value
      .replace(/\D/g, "")
      .slice(0, 10);
  };
  return (
    <>
      <div
        className="order-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Order actions"
      >
        <section className="order-sheet">
          <div className="sheet-handle" />
          <h2>Order actions</h2>
          <p>Choose how you want to complete this order.</p>
          <div className="customer-details">
            <div className="customer-details-title">
              <span>
                <Icon name="users" size={26} />
              </span>
              <b>
                Customer Details <small>(optional)</small>
              </b>
            </div>
            <div className="customer-inputs">
              <input
                aria-label="Customer name"
                maxLength="30"
                placeholder="Name"
              />
              <input
                aria-label="Mobile number"
                type="tel"
                inputMode="numeric"
                maxLength="10"
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                placeholder="Mobile Number"
                onInput={keepDigits}
              />
            </div>
          </div>
          <h3>PAYMENT MODE</h3>
          <div className="payment-buttons">
            {methods.map((method) => (
              <button
                key={method}
                className={payment === method ? "selected" : ""}
                onClick={() => setPayment(method)}
              >
                {method}
              </button>
            ))}
          </div>
          <div className="finish-options">
            <button>
              <span>
                <Icon name="receipt" size={35} />
              </span>
              <b>Save</b>
              <small>Save without printing.</small>
            </button>
            <button>
              <span className="print-icon">
                <Icon name="printer" size={35} />
              </span>
              <b>Print</b>
              <small>Save & print bill.</small>
            </button>
            <button>
              <span className="whatsapp">
                <Icon name="receipt" size={35} />
              </span>
              <b>WhatsApp</b>
              <small>Save order & share PDF on WhatsApp.</small>
            </button>
          </div>
          <div className="receipt-settings">
            <button className="multiple" onClick={() => setShowSettings(true)}>
              <span>
                <Icon name="report" size={32} />
              </span>
              <div>
                <b>Multiple Receipts</b>
                <small>2 copies ready • Tap to print</small>
              </div>
            </button>
            <button className="settings" onClick={() => setShowSettings(true)}>
              <span>⚙</span>
              <small>Settings</small>
            </button>
          </div>
          <button className="close-sheet" onClick={onClose}>
            × &nbsp;Close
          </button>
        </section>
      </div>
      {showSettings && (
        <ReceiptSettings onClose={() => setShowSettings(false)} />
      )}
    </>
  );
}

const receiptTypes = [
  ["Customer Copy", "Regular bill receipt for the guest."],
  ["Manager Copy", "Same format as customer copy."],
  ["KOT", "Kitchen order ticket with item quantities."],
  ["Item-wise KOT", "Print every product on a separate KOT slip."],
  ["Category-wise KOT", "Print one KOT slip for every product category."],
  ["Delivery Copy", "Packing and delivery handoff copy."],
];

function ReceiptSettings({ onClose }) {
  const [selected, setSelected] = useState([0, 1]);
  const toggle = (index) =>
    setSelected((items) =>
      items.includes(index)
        ? items.filter((item) => item !== index)
        : [...items, index],
    );
  return (
    <div
      className="receipt-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Multiple receipts settings"
    >
      <section className="receipt-sheet">
        <div className="sheet-handle" />
        <div className="receipt-heading">
          <div>
            <h2>Multiple Receipts</h2>
            <p>Select copies and arrange their print order.</p>
          </div>
          <span>
            <Icon name="printer" size={20} /> Bluetooth / USB
          </span>
        </div>
        <div className="receipt-labels">
          <b>RECEIPT COPIES</b>
          <b>PRINT ORDER</b>
        </div>
        <div className="receipt-type-list">
          {receiptTypes.map(([name, description], index) => (
            <article
              className={
                selected.includes(index)
                  ? "receipt-type selected"
                  : "receipt-type"
              }
              key={name}
            >
              <button
                className="receipt-check"
                onClick={() => toggle(index)}
                aria-label={`Toggle ${name}`}
              >
                {selected.includes(index) && "✓"}
              </button>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <span className="order-number">{index + 1}</span>
              <div className="order-arrows">
                <button>⌃</button>
                <button>⌄</button>
              </div>
            </article>
          ))}
        </div>
        <b className="copies-selected">
          {selected.length} {selected.length === 1 ? "copy" : "copies"} selected
        </b>
        <footer className="receipt-footer">
          <button onClick={onClose}>Cancel</button>
          <button onClick={onClose}>Save Config</button>
          <button className="save-and-print" onClick={onClose}>
            <Icon name="printer" size={25} /> Save & Print
          </button>
        </footer>
      </section>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("dashboard");
  if (screen === "products") return <Products onNavigate={setScreen} />;
  if (screen === "edit") return <EditProduct onNavigate={setScreen} />;
  if (screen === "reorder") return <ReorderProducts onNavigate={setScreen} />;
  if (screen === "quick") return <QuickBill onNavigate={setScreen} />;
  return <Dashboard onNavigate={setScreen} />;
}
