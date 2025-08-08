class TasksController < ApplicationController
  before_action :authorize_request
  before_action :set_task, only: [:update, :destroy]
  before_action :authorize_admin, only: [:create, :destroy]
  before_action :authorize_update_access, only: [:update]

  def index
    tasks = @current_user.role == 'admin' ? Task.all : Task.where(user_id: @current_user.id)
    render json: tasks.as_json(include: { user: { only: [:id, :name, :email] } })
  end

  def create
    task = Task.new(task_params)
    if task.save
      render json: task, status: :created
    else
      render json: { errors: task.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @task.update(task_params)
      render json: @task
    else
      render json: { errors: @task.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @task.destroy
    render json: { message: 'Task deleted successfully' }
  end

  private

  def task_params
    params.require(:task).permit(:title, :description, :completed, :user_id)
  end

  def set_task
    @task = Task.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Task not found' }, status: :not_found
  end

  def authorize_update_access
    return if @current_user.role == 'admin'

    # Allow user to only toggle their own task's completed field
    if @task.user_id == @current_user.id &&
       (params[:task]&.keys == ["completed"])
      return
    end

    render json: { error: 'Forbidden' }, status: :forbidden
  end
end
