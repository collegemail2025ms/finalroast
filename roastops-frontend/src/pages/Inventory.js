import { useEffect, useState } from "react";
import API from "../services/api";

function Inventory() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", quantity: 1 });
  const [editingItem, setEditingItem] = useState(null);
  const [editValues, setEditValues] = useState({ name: "", quantity: 1 });

  const fetchItems = () => {
    API.get("/inventory_items").then((res) => setItems(res.data));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAdd = () => {
    if (!newItem.name || newItem.quantity < 1) return;
    API.post("/inventory_items", newItem).then(() => {
      setNewItem({ name: "", quantity: 1 });
      fetchItems();
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      API.delete(`/inventory_items/${id}`).then(fetchItems);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item.id);
    setEditValues({ name: item.name, quantity: item.quantity });
  };

  const handleSave = (id) => {
    API.patch(`/inventory_items/${id}`, editValues).then(() => {
      setEditingItem(null);
      fetchItems();
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Inventory Management</h2>

      {/* Add New Item */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5>Add New Item</h5>
        <div className="row g-2">
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Item Name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              type="number"
              min="1"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })}
            />
          </div>
          <div className="col-md-4">
            <button className="btn btn-coffee w-100" onClick={handleAdd}>
              Add Item
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="card shadow-sm">
        <table className="table table-striped mb-0">
          <thead className="table-dark">
            <tr>
              <th scope="col">Item Name</th>
              <th scope="col">Quantity</th>
              <th scope="col" style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td>
                    {editingItem === item.id ? (
                      <input
                        className="form-control"
                        value={editValues.name}
                        onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                      />
                    ) : (
                      item.name
                    )}
                  </td>
                  <td>
                    {editingItem === item.id ? (
                      <input
                        className="form-control"
                        type="number"
                        min="1"
                        value={editValues.quantity}
                        onChange={(e) => setEditValues({ ...editValues, quantity: parseInt(e.target.value) })}
                      />
                    ) : (
                      item.quantity
                    )}
                  </td>
                  <td>
                    {editingItem === item.id ? (
                      <>
                        <button className="btn btn-sm btn-success me-2" onClick={() => handleSave(item.id)}>Save</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingItem(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(item)}>Edit</button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">No items found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inventory;
