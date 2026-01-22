import React, { useState, useEffect } from "react";
import {
	Cloud,
	CloudRain,
	Sun,
	Wind,
	Droplets,
	RefreshCw,
	AlertCircle,
} from "lucide-react";

const WeatherForecast = () => {
	const [forecastData, setForecastData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [location, setLocation] = useState("Bangladesh");
	const [currentTime, setCurrentTime] = useState(new Date());

	// Fetch weather data from Open-Meteo API
	const fetchWeatherData = async (lat = 23.8103, lon = 90.4125) => {
		try {
			setLoading(true);
			setError(null);

			console.log("📡 Fetching weather data...");

			const response = await fetch(
				`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,wind_speed_10m_max&timezone=auto&forecast_days=3`,
				{
					method: "GET",
					headers: {
						Accept: "application/json",
					},
				}
			);

			console.log("📡 Response status:", response.status);

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const data = await response.json();
			console.log("📡 Weather data received:", data);

			if (data.daily && data.daily.time) {
				setForecastData({
					current: data.current,
					daily: data.daily,
					timezone: data.timezone,
				});
				setError(null);
			} else {
				throw new Error("Invalid data format from API");
			}
		} catch (err) {
			console.error("❌ Weather fetch error:", err);
			setError(`Failed to load weather: ${err.message}`);
		} finally {
			setLoading(false);
		}
	};

	// Get weather icon based on WMO weather code
	const getWeatherIcon = (code) => {
		if (code === 0 || code === 1)
			return <Sun className="w-12 h-12 text-yellow-400" />;
		if (code === 2 || code === 3)
			return <Cloud className="w-12 h-12 text-gray-400" />;
		if (code >= 45 && code <= 67)
			return <Cloud className="w-12 h-12 text-gray-500" />;
		if (code >= 80 && code <= 82)
			return <CloudRain className="w-12 h-12 text-blue-400" />;
		if (code >= 85 && code <= 86)
			return <CloudRain className="w-12 h-12 text-blue-600" />;
		return <Sun className="w-12 h-12 text-yellow-400" />;
	};

	// Get weather description
	const getWeatherDescription = (code) => {
		const descriptions = {
			0: "Clear Sky",
			1: "Mainly Clear",
			2: "Partly Cloudy",
			3: "Overcast",
			45: "Foggy",
			48: "Depositing Rime Fog",
			51: "Light Drizzle",
			53: "Moderate Drizzle",
			55: "Dense Drizzle",
			61: "Slight Rain",
			63: "Moderate Rain",
			65: "Heavy Rain",
			71: "Slight Snow",
			73: "Moderate Snow",
			75: "Heavy Snow",
			80: "Slight Rain Showers",
			81: "Moderate Rain Showers",
			82: "Violent Rain Showers",
			85: "Slight Snow Showers",
			86: "Heavy Snow Showers",
			95: "Thunderstorm",
			96: "Thunderstorm with Hail",
			99: "Thunderstorm with Heavy Hail",
		};
		return descriptions[code] || "Unknown";
	};

	useEffect(() => {
		// Fetch initial weather data
		fetchWeatherData();

		// Update time every minute
		const timeInterval = setInterval(() => {
			setCurrentTime(new Date());
		}, 60000);

		// Auto-refresh weather every 30 minutes
		const weatherInterval = setInterval(() => {
			fetchWeatherData();
		}, 30 * 60 * 1000);

		return () => {
			clearInterval(timeInterval);
			clearInterval(weatherInterval);
		};
	}, []);

	// Manually refresh weather
	const handleRefresh = () => {
		fetchWeatherData();
	};

	if (loading && !forecastData) {
		return (
			<div className="w-full bg-gradient-to-r from-emerald-50 via-green-50 to-cyan-50 py-12 px-6">
				<div className="max-w-7xl mx-auto">
					<div className="flex items-center justify-center gap-3">
						<div className="animate-spin">
							<RefreshCw className="w-8 h-8 text-green-600" />
						</div>
						<p className="text-green-700 text-lg font-semibold">
							Loading weather forecast...
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="w-full bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 py-16 px-6 border-t border-emerald-100">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex justify-between items-center mb-10 flex-wrap gap-4">
					<div>
						<h2 className="text-4xl font-bold text-green-800 mb-2">
							Weather Forecast
						</h2>
						<p className="text-green-600 text-lg">{location}</p>
					</div>
					<button
						onClick={handleRefresh}
						disabled={loading}
						className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-all flex items-center gap-2 disabled:opacity-50 shadow-md"
					>
						<RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
						Refresh
					</button>
				</div>

				{/* Error Message */}
				{error && (
					<div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6 flex items-center gap-2">
						<AlertCircle className="w-5 h-5" />
						{error}
					</div>
				)}

				{/* Current Temperature Display */}
				{forecastData && forecastData.current && (
					<div className="mb-8 bg-white bg-opacity-80 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl border border-green-100">
						<p className="text-green-600 text-lg font-semibold mb-2">
							Current Temperature
						</p>
						<div className="flex items-center justify-center gap-6">
							<div>{getWeatherIcon(forecastData.current.weather_code)}</div>
							<div>
								<p className="text-7xl font-bold text-green-700">
									{Math.round(forecastData.current.temperature_2m)}°C
								</p>
								<p className="text-xl text-gray-700 mt-2">
									{getWeatherDescription(forecastData.current.weather_code)}
								</p>
								<p className="text-sm text-gray-600 mt-1">
									Wind: {Math.round(forecastData.current.wind_speed_10m)} km/h
								</p>
							</div>
						</div>
						<p className="text-xs text-green-600 mt-4">
							Real-time • Updates every 30 minutes
						</p>
					</div>
				)}

				{/* Forecast Cards */}
				{forecastData ? (
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{/* 3-Day Forecast Cards */}
						{forecastData.daily.time.slice(0, 3).map((date, index) => {
							const maxTemp = Math.round(
								forecastData.daily.temperature_2m_max[index]
							);
							const minTemp = Math.round(
								forecastData.daily.temperature_2m_min[index]
							);
							const weatherCode = forecastData.daily.weather_code[index];
							const precipitation =
								forecastData.daily.precipitation_sum[index] || 0;
							const windSpeed = Math.round(
								forecastData.daily.wind_speed_10m_max[index]
							);

							// Parse date
							const dateObj = new Date(date);
							const dayName = dateObj.toLocaleDateString("en-US", {
								weekday: "long",
							});
							const dateStr = dateObj.toLocaleDateString("en-US", {
								month: "short",
								day: "numeric",
							});

							// Check if it's today
							const today = new Date();
							const isToday = dateObj.toDateString() === today.toDateString();

							return (
								<div
									key={date}
									className="bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-8 text-gray-800 shadow-lg hover:shadow-xl hover:bg-opacity-80 transition-all duration-300 border border-green-100"
								>
									{/* Date Header */}
									<div className="text-center mb-6">
										<p className="text-sm font-semibold text-green-600 uppercase">
											{isToday ? "Today" : dayName}
										</p>
										<p className="text-2xl font-bold text-gray-800">
											{dateStr}
										</p>
									</div>

									{/* Weather Icon */}
									<div className="flex justify-center mb-6">
										{getWeatherIcon(weatherCode)}
									</div>

									{/* Weather Description */}
									<p className="text-center text-lg font-semibold mb-6 text-gray-700">
										{getWeatherDescription(weatherCode)}
									</p>

									{/* Temperature */}
									<div className="bg-gradient-to-r from-green-100 to-cyan-100 rounded-xl p-4 mb-6">
										<div className="flex justify-between items-center">
											<div>
												<p className="text-green-700 text-sm font-semibold">
													Max
												</p>
												<p className="text-3xl font-bold text-gray-800">
													{maxTemp}°C
												</p>
											</div>
											<div className="text-right">
												<p className="text-green-700 text-sm font-semibold">
													Min
												</p>
												<p className="text-3xl font-bold text-gray-800">
													{minTemp}°C
												</p>
											</div>
										</div>
									</div>

									{/* Weather Details */}
									<div className="space-y-3">
										{/* Precipitation */}
										<div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
											<div className="flex items-center gap-3">
												<Droplets className="w-5 h-5 text-blue-500" />
												<span className="text-sm text-gray-700">
													Precipitation
												</span>
											</div>
											<span className="font-semibold text-gray-800">
												{precipitation.toFixed(1)}mm
											</span>
										</div>

										{/* Wind Speed */}
										<div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
											<div className="flex items-center gap-3">
												<Wind className="w-5 h-5 text-cyan-500" />
												<span className="text-sm text-gray-700">
													Wind Speed
												</span>
											</div>
											<span className="font-semibold text-gray-800">
												{windSpeed} km/h
											</span>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				) : (
					<div className="bg-gray-100 border border-gray-200 rounded-lg p-8 text-center text-gray-600">
						<AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
						<p className="text-lg">No forecast data available</p>
					</div>
				)}

				{/* Last Update Time */}
				<div className="text-center mt-10 text-green-600 text-sm font-medium">
					Last updated: {currentTime.toLocaleTimeString("en-US")}
				</div>
			</div>
		</div>
	);
};

export default WeatherForecast;
