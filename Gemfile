source "https://rubygems.org"

gem "rails", "~> 8.0.4"

# Database
gem "pg", "~> 1.1"

# Web server
gem "puma", ">= 5.0"

# Authentication
gem "bcrypt", "~> 3.1"

# CORS (for React / frontend integration)
gem "rack-cors"

# Performance
gem "bootsnap", require: false

group :development, :test do
  gem "debug", platforms: %i[mri windows], require: "debug/prelude"
  gem "brakeman", require: false
  gem "rubocop-rails-omakase", require: false
end
