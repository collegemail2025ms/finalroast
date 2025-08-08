class UsageLog < ApplicationRecord
  belongs_to :user
  belongs_to :inventory_item

  validates :used_quantity, presence: true, numericality: { greater_than: 0 }
end
