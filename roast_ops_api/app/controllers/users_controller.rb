class UsersController < ApplicationController
  before_action :authorize_request, except: [:create]
  before_action :set_user, only: [:show, :update, :destroy]
  before_action :authorize_admin, only: [:destroy]

  # GET /users
  def index
    if @current_user.role == 'admin'
      render json: User.all, status: :ok
    else
      # Non-admin users can only see their own profile
      render json: [@current_user], status: :ok
    end
  end

  # GET /users/:id
  def show
    render json: @user, status: :ok
  end

  # POST /register
  def create
    user = User.new(user_params)
    if user.save
      render json: { message: 'User registered successfully', user: user }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PUT /users/:id
  def update
    if @user.update(user_params)
      render json: { message: 'User updated successfully', user: @user }, status: :ok
    else
      render json: { errors: @user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /users/:id
  def destroy
    @user.destroy
    render json: { message: 'User deleted successfully' }, status: :ok
  end

  # GET /me
  def me
    render json: @current_user
  end

  # PATCH /profile
  def update_profile
    if @current_user.update(user_params)
      render json: @current_user
    else
      render json: { errors: @current_user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def set_user
    @user = User.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'User not found' }, status: :not_found
  end

  def user_params
    if params[:user].present?
      params.require(:user).permit(:name, :surname, :email, :password, :password_confirmation, :role, :dob, :address, :phone, :emergency_contact)
    else
      params.permit(:name, :surname, :email, :password, :password_confirmation, :role, :dob, :address, :phone, :emergency_contact)
    end
  end
end
