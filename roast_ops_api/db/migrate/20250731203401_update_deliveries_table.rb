class UpdateDeliveriesTable < ActiveRecord::Migration[7.0]
  def change
    # Safely add :expected_date only if it doesn't already exist
    unless column_exists?(:deliveries, :expected_date)
      add_column :deliveries, :expected_date, :date
    end

    # Safely add :user_id foreign key only if it doesn't already exist
    unless column_exists?(:deliveries, :user_id)
      add_reference :deliveries, :user, foreign_key: true
    end
  end
end
