export async function fetchTracking(carrier, trackingNumber) {
  const token = localStorage.getItem("token");
  const res = await fetch(`/track/${carrier}/${trackingNumber}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tracking info");
  }

  return await res.json();
}
