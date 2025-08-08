import { useEffect, useState } from "react";
import API from "../services/api";

function Deliveries({ user }) {
  const [deliveries, setDeliveries] = useState([]);
  const [trackingData, setTrackingData] = useState({});
  const [newDelivery, setNewDelivery] = useState({
    courier: "",
    tracking_number: "",
  });

  const courierNames = {
    anpost: "An Post",
    dpd: "DPD",
    "shop.ie": "Shop.ie",
  };

  const fetchDeliveries = () => {
    API.get("/deliveries")
      .then((res) => setDeliveries(res.data))
      .catch((err) => console.error("Error fetching deliveries", err));
  };

  const fetchTrackingStatuses = async () => {
    const updates = {};
    for (let d of deliveries) {
      try {
        const res = await API.get(`/deliveries/track/${d.courier}/${d.tracking_number}`);
        updates[d.id] = res.data;
      } catch (err) {
        console.error(`Tracking failed for ${d.tracking_number}`, err);
      }
    }
    setTrackingData(updates);
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  useEffect(() => {
    if (deliveries.length) {
      fetchTrackingStatuses();
      const interval = setInterval(fetchTrackingStatuses, 60000);
      return () => clearInterval(interval);
    }
  }, [deliveries]);

  const handleAdd = () => {
    if (!newDelivery.courier || !newDelivery.tracking_number) {
      alert("Courier and tracking number are required.");
      return;
    }
    API.post("/deliveries", newDelivery)
      .then(() => {
        setNewDelivery({ courier: "", tracking_number: "" });
        fetchDeliveries();
      })
      .catch((err) => console.error("Error adding delivery", err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this delivery?")) return;
    API.delete(`/deliveries/${id}`)
      .then(() => fetchDeliveries())
      .catch((err) => console.error("Error deleting delivery", err));
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Deliveries</h2>

      {user?.role === "admin" && (
        <div className="card p-3 mb-4 shadow-sm">
          <h5>Add Delivery</h5>
          <div className="row">
            <div className="col-md-4">
              <select
                className="form-select mb-2"
                value={newDelivery.courier}
                onChange={(e) =>
                  setNewDelivery({ ...newDelivery, courier: e.target.value })
                }
              >
                <option value="">Select Courier</option>
                <option value="anpost">An Post</option>
                <option value="dpd">DPD</option>
                <option value="shop.ie">Shop.ie</option>
              </select>
            </div>
            <div className="col-md-6">
              <input
                className="form-control mb-2"
                placeholder="Tracking Number"
                value={newDelivery.tracking_number}
                onChange={(e) =>
                  setNewDelivery({ ...newDelivery, tracking_number: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100" onClick={handleAdd}>
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      <table className="table table-striped shadow-sm mb-4">
        <thead>
          <tr>
            <th>Courier</th>
            <th>Tracking Number</th>
            <th>Status</th>
            <th>Last Update</th>
            {user?.role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {deliveries.map((d) => {
            const track = trackingData[d.id];
            return (
              <tr key={d.id}>
                <td>{courierNames[d.courier] || d.courier}</td>
                <td>{d.tracking_number}</td>
                <td>{track?.tag || "Pending"}</td>
                <td>{track?.checkpoints?.at(-1)?.message || "Waiting..."}</td>
                {user?.role === "admin" && (
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(d.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Deliveries;
