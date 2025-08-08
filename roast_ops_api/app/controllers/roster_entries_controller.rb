class RosterEntriesController < ApplicationController
  before_action :authorize_request
  before_action :authorize_admin, only: [:create, :update, :destroy]

  # GET /roster_entries
  def index
    entries = @current_user.role == 'admin' ? RosterEntry.all : RosterEntry.where(user_id: @current_user.id)
    render json: entries.as_json(include: { user: { only: [:id, :name, :email] } })
  end


  # POST /roster_entries (Admin only)
  def create
    entry = RosterEntry.new(roster_entry_params)
    if entry.save
      render json: entry, status: :created
    else
      render json: { errors: entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH /roster_entries/:id (Admin only)
  def update
    entry = RosterEntry.find(params[:id])
    if entry.update(roster_entry_params)
      render json: entry
    else
      render json: { errors: entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /roster_entries/:id (Admin only)
  def destroy
    RosterEntry.find(params[:id]).destroy
    head :no_content
  end

  private

  def roster_entry_params
    params.require(:roster_entry).permit(:user_id, :date, :shift)
  end
end
