const cityCoordinates = {
  arara: { name: 'Arara', latitude: 32.497, longitude: 35.101 },
  haifa: { name: 'Haifa', latitude: 32.794, longitude: 34.989 },
  telaviv: { name: 'Tel Aviv', latitude: 32.085, longitude: 34.782 },
  jerusalem: { name: 'Jerusalem', latitude: 31.768, longitude: 35.214 },
  netanya: { name: 'Netanya', latitude: 32.321, longitude: 34.853 },
  hadera: { name: 'Hadera', latitude: 32.434, longitude: 34.919 }
};

const normalizeCity = (city = '') => city.toLowerCase().replace(/\s+/g, '').replace('-', '');

const getWeatherByCity = async (req, res) => {
  const city = req.query.city || 'Haifa';
  const selectedCity = cityCoordinates[normalizeCity(city)] || cityCoordinates.haifa;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current_weather=true`;
  const response = await fetch(url);

  if (!response.ok) {
    return res.status(502).json({ message: 'Weather API error' });
  }

  const data = await response.json();

  res.json({
    city: selectedCity.name,
    temperature: data.current_weather?.temperature,
    windspeed: data.current_weather?.windspeed,
    weathercode: data.current_weather?.weathercode,
    time: data.current_weather?.time,
    source: 'Open-Meteo'
  });
};

module.exports = { getWeatherByCity };
