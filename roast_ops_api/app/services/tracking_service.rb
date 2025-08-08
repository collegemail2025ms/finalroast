class TrackingService
  include HTTParty
  base_uri 'https://api.aftership.com/v4'

  def initialize
    @headers = {
      "aftership-api-key" => ENV['AFTERSHIP_API_KEY'],
      "Content-Type" => "application/json"
    }
  end

  def track(slug, tracking_number)
    self.class.get("/trackings/#{slug}/#{tracking_number}", headers: @headers)
  end
end
