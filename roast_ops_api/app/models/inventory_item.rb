class InventoryItem < ApplicationRecord
  has_many :usage_logs, dependent: :destroy
  validates :name, presence: true
  validates :quantity, numericality: { greater_than_or_equal_to: 0 }
end
