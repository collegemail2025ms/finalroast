import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/me")
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = () => {
    API.patch("/profile", profile)
      .then((res) => {
        setProfile(res.data);
        alert("Profile updated successfully!");
      })
      .catch(() => alert("Failed to update profile."));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>My Profile</h2>
      <div className="card p-3 shadow-sm">
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={profile.name || ""}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Surname"
          value={profile.surname || ""}
          onChange={(e) => setProfile({ ...profile, surname: e.target.value })}
        />
        <input
          className="form-control mb-2"
          type="date"
          value={profile.dob || ""}
          onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Address"
          value={profile.address || ""}
          onChange={(e) => setProfile({ ...profile, address: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Phone"
          value={profile.phone || ""}
          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Emergency Contact"
          value={profile.emergency_contact || ""}
          onChange={(e) => setProfile({ ...profile, emergency_contact: e.target.value })}
        />
        <button className="btn btn-coffee w-100" onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
}

export default Profile;
