const items = ["Products & categories", "Stock and inventory", "Customer orders", "Customers", "Sales reports", "Delivery settings"];
export default function AdminPreview() {
  return <main className="simple"><a className="brand" href="/">ASTON <span>FASHIONS</span></a><div className="panel"><div className="eyebrow">MANAGEMENT CONCEPT</div><h1>Store dashboard</h1><p>This is a visual prototype, not a secure administration system. Do not enter real customer or business data here.</p><div className="admin-grid">{items.map(x => <div className="admin-item" key={x}>{x}<span>Setup pending</span></div>)}</div><a href="/">Back to storefront</a></div></main>;
}
