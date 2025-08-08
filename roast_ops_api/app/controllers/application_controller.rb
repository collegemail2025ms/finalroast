class ApplicationController < ActionController::API
  before_action :authorize_request
  attr_reader :current_user

  private

  def authorize_request
    header = request.headers['Authorization']
    token = header.split(' ').last if header
    decoded = JsonWebToken.decode(token)
    @current_user = User.find(decoded[:user_id]) if decoded
  rescue ActiveRecord::RecordNotFound, JWT::DecodeError
    render json: { errors: 'Unauthorized or invalid token' }, status: :unauthorized
  end

  def authorize_admin
    render json: { error: 'Unauthorized - Admins only' }, status: :forbidden unless @current_user&.role == 'admin'
  end
end
