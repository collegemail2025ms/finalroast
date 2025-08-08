puts "Seeding database..."

# Clear existing data (order matters due to dependencies)
Task.destroy_all
Delivery.destroy_all
InventoryItem.destroy_all
RosterEntry.destroy_all
User.destroy_all

# ------------------------
# Create Users
# ------------------------
admin = User.create!(
  name: "Admin User",
  email: "admin@example.com",
  password: "password",
  role: "admin"
)

user1 = User.create!(
  name: "John Doe",
  email: "john@example.com",
  password: "password",
  role: "user"
)

user2 = User.create!(
  name: "Jane Smith",
  email: "jane@example.com",
  password: "password",
  role: "user"
)

puts "Created Users: #{User.count}"

# ------------------------
# Create Tasks
# ------------------------
Task.create!([
  { title: "Check inventory", description: "Verify low stock items", user: admin },
  { title: "Pack orders", description: "Pack orders for delivery", user: user1 },
  { title: "Update delivery schedule", description: "Adjust dates for next week", user: admin },
  { title: "Clean coffee machine", description: "Run a deep clean cycle", user: user2 },
  { title: "Prepare invoices", description: "Generate invoices for July", user: admin }
])

puts "Created Tasks: #{Task.count}"

# ------------------------
# Create Deliveries
# ------------------------
Delivery.create!([
  { courier: "AnPost", tracking_number: "ANP12345", expected_date: Date.today + 2, status: "In Transit" },
  { courier: "DPD", tracking_number: "DPD98765", expected_date: Date.today + 4, status: "Pending" },
  { courier: "Shop.ie", tracking_number: "SHP56789", expected_date: Date.today + 1, status: "Delivered" }
])

puts "Created Deliveries: #{Delivery.count}"

# ------------------------
# Create Inventory Items
# ------------------------
InventoryItem.create!([
  { name: "Coffee Beans", quantity: 5 },
  { name: "Milk", quantity: 1 },
  { name: "Cups", quantity: 10 },
  { name: "Sugar", quantity: 2 },
  { name: "Coffee Filters", quantity: 0 }
])

puts "Created Inventory Items: #{InventoryItem.count}"

# ------------------------
# Create Roster Entries
# ------------------------
RosterEntry.create!([
  { user: admin, date: Date.today, shift: "09:00–17:00" },
  { user: user1, date: Date.today + 1, shift: "10:00–18:00" },
  { user: user2, date: Date.today + 2, shift: "08:00–16:00" },
  { user: user1, date: Date.today + 3, shift: "09:00–17:00" },
  { user: admin, date: Date.today + 4, shift: "11:00–19:00" }
])

puts "Created Roster Entries: #{RosterEntry.count}"
puts "Seeding completed."
