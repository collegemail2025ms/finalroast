class Delivery < ApplicationRecord
  belongs_to :user
  validates :courier, :tracking_number, presence: true
end
