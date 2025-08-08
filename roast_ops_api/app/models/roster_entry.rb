class RosterEntry < ApplicationRecord
  belongs_to :user
  validates :shift, :date, presence: true
end
