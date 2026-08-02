import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/weather", async (req, res) => {
  const cityname = req.query.cityname;

  if (!cityname) {
    return res.status(400).send({
      message: "cityname is required",
    });
  }

  try {
    const apiKey = "d2bc6373ea337f2551b79a6ad06cadf7";

    const resp = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apiKey}&units=metric`
    );

    const data = resp.data;

    return res.send({
      message: "Weather fetched successfully",
      data: {
        city: data.name,
        temperature: data.main.temp,
        weather: data.weather[0].main,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).send({
      message: error.response?.data?.message || "Something went wrong",
    });
  }
});

export default app;