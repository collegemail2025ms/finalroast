class InventoryItemsController < ApplicationController
  before_action :authorize_request
  before_action :authorize_admin, only: [:create, :update, :destroy]

  def index
    render json: InventoryItem.all
  end

  def create
    item = InventoryItem.new(item_params)
    if item.save
      render json: item, status: :created
    else
      render json: { errors: item.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    item = InventoryItem.find(params[:id])
    if item.update(item_params)
      render json: item
    else
      render json: { errors: item.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    InventoryItem.find(params[:id]).destroy
    render json: { message: 'Inventory item deleted successfully' }
  end

  private

  def item_params
    params.permit(:name, :quantity)
  end
end
