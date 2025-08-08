class CreateUsageLogs < ActiveRecord::Migration[8.0]
  def change
    create_table :usage_logs do |t|
      t.references :user, null: false, foreign_key: true
      t.references :inventory_item, null: false, foreign_key: true
      t.integer :used_quantity
      t.string :note

      t.timestamps
    end
  end
end
