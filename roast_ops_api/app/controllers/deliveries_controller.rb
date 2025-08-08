require 'net/http'
require 'json'

class DeliveriesController < ApplicationController
  before_action :authorize_request

  def index
    deliveries = Delivery.where(user_id: @current_user.id)
    render json: deliveries
  end

  def create
    delivery = Delivery.new(delivery_params.merge(user_id: @current_user.id, status: "Pending"))
    if delivery.save
      render json: delivery, status: :created
    else
      render json: { errors: delivery.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    delivery = Delivery.find(params[:id])
    delivery.destroy
    head :no_content
  end

  def track
    slug = params[:carrier]
    tracking_number = params[:tracking_number]

    # Make AfterShip API call
    url = URI("https://api.aftership.com/v4/trackings/#{slug}/#{tracking_number}")
    http = Net::HTTP.new(url.host, url.port)
    http.use_ssl = true

    request = Net::HTTP::Get.new(url)
    request["aftership-api-key"] = ENV["AFTERSHIP_API_KEY"]
    request["Content-Type"] = "application/json"

    response = http.request(request)

    if response.code == "200"
      data = JSON.parse(response.body)["data"]["tracking"]
      render json: {
        slug: slug,
        tracking_number: tracking_number,
        tag: data["tag"],
        expected_delivery: data["expected_delivery"],
        checkpoints: data["checkpoints"]
      }
    else
      render json: { error: "Unable to track package" }, status: :bad_request
    end
  end

  private

  def delivery_params
    params.require(:delivery).permit(:courier, :tracking_number, :expected_date)
  end
end
