class AdminController < ApplicationController
  before_action :authorize_admin

  def dashboard
    tasks = Task.all
    deliveries = Delivery.where('expected_date >= ?', Date.today)
    low_inventory = InventoryItem.where('quantity < ?', 2)

    render json: {
      tasks: tasks,
      upcoming_deliveries: deliveries,
      low_inventory: low_inventory
    }
  end
end
