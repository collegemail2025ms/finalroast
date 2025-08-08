class CreateDeliveries < ActiveRecord::Migration[8.0]
  def change
    create_table :deliveries do |t|
      t.string :courier, null: false
      t.string :tracking_number, null: false
      t.date :expected_date
      t.string :status, default: 'Pending'

      t.timestamps
    end
  end
end
