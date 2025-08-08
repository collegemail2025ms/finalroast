Rails.application.routes.draw do
  # Authentication
  post "/login", to: "auth#login"
  post "/register", to: "users#create"

  # User Profile
  get "/me", to: "users#me"
  patch "/profile", to: "users#update_profile"

  # Admin Dashboard
  get "/admin_dashboard", to: "admin#dashboard"

  # Users (admin-only)
  resources :users, only: [:index, :show, :update, :destroy]

  # Tasks and Roster
  resources :tasks
  resources :roster_entries

  # Deliveries (with external tracking route)
  get "/deliveries/track/:carrier/:tracking_number", to: "deliveries#track"
  resources :deliveries, only: [:index, :create, :destroy]

  # Inventory Items (with usage notes)
  resources :inventory_items do
    post 'add_usage_note', on: :member
    get 'usage_logs', on: :collection
  end
end
