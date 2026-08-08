<template>
  <div class="container">
    <div class="header">
      <h1>WEATHER APP</h1>

      <div class="search-bar">
        <input
          type="text"
          v-model="city"
          placeholder="Enter city name"
          class="search-input"
          @keyup.enter="searchByCity"
        />

        <button @click="searchByCity" class="search-button">
          Search
        </button>
      </div>
    </div>

    <main>
      <div v-if="weatherData">
        <h2>
          {{ weatherData.name }}, {{ weatherData.sys.country }}
        </h2>

        <div>
          <img :src="iconUrl" alt="Weather Icon" />
          <p>{{ temperature }} °C</p>
        </div>

        <span>{{ weatherData.weather[0].description }}</span>
      </div>
    </main>
  </div>
</template>

<script>
import axios from 'axios'

const apikey = import.meta.env.VITE_OPENWEATHER_API_KEY

export default {
  name: 'WeatherView',

  data() {
    return {
      city: '',
      weatherData: null,
      hourlyForecast: [],
      dailyForecast: []
    }
  },

  computed: {
    temperature() {
      return this.weatherData
        ? Math.round(this.weatherData.main.temp)
        : null
    },

    iconUrl() {
      return this.weatherData
        ? `https://openweathermap.org/img/wn/${this.weatherData.weather[0].icon}@2x.png`
        : null
    }
  },

  mounted() {
    this.fetchCurrentLocationWeather()
  },

  methods: {
    async fetchCurrentLocationWeather() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords

            const url =
              `https://api.openweathermap.org/data/2.5/weather` +
              `?lat=${latitude}` +
              `&lon=${longitude}` +
              `&appid=${apikey}` +
              `&units=metric`

            await this.fetchWeatherData(url)
          },
          (error) => {
            console.error('Error getting current location:', error)
          }
        )
      }
    },
    async searchByCity() {
      if (!this.city.trim()) {
        alert('Please enter a city name')
        return
      }
      const url =
        `https://api.openweathermap.org/data/2.5/weather` +
        `?q=${encodeURIComponent(this.city)}` +
        `&appid=${apikey}` +
        `&units=metric`

      await this.fetchWeatherData(url)
    },

    async fetchWeatherData(url) {
      try {
        const response = await axios.get(url)
        this.weatherData = response.data
      } catch (error) {
        console.error('Error fetching weather data:', error)
        alert('Unable to find weather information for this city.')
      }
    }
  }
}
</script>

<style scoped>
.container {
  text-align: center;
  margin-top: 20px;
}

.header {
  text-align: center;
}

.search-bar {
  display: flex;
  justify-content: center;
  align-items: center;
}

.search-input {
  height: 32px;
  padding: 4px 8px;
}

.search-button {
  height: 32px;
}

main {
  text-align: center;
}

main img {
  width: 80px;
  height: 80px;
}
</style>