class User < ApplicationRecord
  has_secure_password
  has_many :tasks
  has_many :roster_entries
  has_many :deliveries, dependent: :destroy

  validates :email, presence: true, uniqueness: true
  validates :role, inclusion: { in: %w[user admin] }
end
