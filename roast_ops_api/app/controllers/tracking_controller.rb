class TrackingController < ApplicationController
  require 'httparty'

  def show
    carrier = params[:carrier]
    tracking_number = params[:tracking_number]

    response = HTTParty.get(
      "https://api.aftership.com/v4/trackings/#{carrier}/#{tracking_number}",
      headers: {
        "aftership-api-key" => ENV["AFTERSHIP_API_KEY"],
        "Content-Type" => "application/json"
      }
    )

    if response.success?
      render json: response["data"]["tracking"]
    else
      render json: { error: "Tracking not found" }, status: :not_found
    end
  end
end
