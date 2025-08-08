class CreateRosterEntries < ActiveRecord::Migration[8.0]
  def change
    create_table :roster_entries do |t|
      t.references :user, null: false, foreign_key: true
      t.date :date, null: false
      t.string :shift, null: false

      t.timestamps
    end
  end
end
