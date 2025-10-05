import { useState } from "react";
import { useEffect } from "react";

function Weather() {
  const [cities, setCities] = useState("Kamalia");
  const [search, setSearch] = useState();
  const [weathers, setWeather] = useState();

  const handleSearch = (event) => {
    if (event.key === "Enter") {
      setCities(search.trim().toLowerCase());
    }
  };

  // Button Click Handler
  <button
    className="btn btn-search bg-white mx-2"
    style={{ color: "#868B94" }}
    onClick={() => setCities(search.trim().toLowerCase())}
  >
    Search
  </button>;

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cities}&appid=3b7431dd21268bfe3b41c78692fd5a45&units=metric`
    )
      .then((response) => response.json())
      .then((weathersinfo) => setWeather(weathersinfo));
  }, [cities]);

  return (
    <>
      {weathers && (
        <div className="row d-flex justify-content-center py-5">
          <div className="col-md-3"></div>

          <div className="col-md-6 text-center">
            <h3>Weather App City Search</h3>
            <input
              type="search"
              onChange={(e) => setSearch(e.target.value)}
              className="p-2 mt-3"
              style={{ borderRadius: "7px", border: "none" }}
              onKeyDown={handleSearch} // Added event listener for key press
              placeholder="search city"
            />
            <button
              className="btn btn-search bg-white mx-2"
              style={{ color: "#868B94" }}
              onClick={() => setCities(search)}
            >
              Search
            </button>
          </div>
          <div className="col-md-3"> </div>
          <div className="col-md-8 col-lg-6 col-xl-5">
            <div
              className="card text-body mt-5"
              style={{ borderRadius: "35px" }}
            >
              <div className="card-body p-5">
                <div className="d-flex">
                  <h6 className="flex-grow-1 text-white">{weathers.name}</h6>
                  <h6 className="text-white"> {weathers.timezone} </h6>
                </div>

                <div className="d-flex flex-column text-center mt-5 mb-4">
                  <h6 className="display-4 mb-0 font-weight-bold text-white">
                    {weathers.main.temp}°C
                  </h6>
                  <span style={{ color: "white" }}>
                    {weathers.weather[0].main}
                  </span>
                  <span className="small" style={{ color: "white" }}>
                    {weathers.weather[0].description}
                  </span>
                </div>

                <div className="d-flex align-items-center">
                  <div className="flex-grow-1" style={{ fontSize: "1rem" }}>
                    <div>
                      <i
                        className="fa-solid fa-wind"
                        style={{ color: "white" }}
                      ></i>
                      <span className="ms-1 text-white">
                        {" "}
                        {weathers.wind.speed} km/h{" "}
                      </span>
                    </div>
                    <div>
                      <i
                        className="fas fa-tint fa-fw"
                        style={{ color: "white" }}
                      ></i>
                      <span className="ms-1 text-white">
                        {" "}
                        {weathers.main.humidity}%{" "}
                      </span>
                    </div>
                    <div>
                      <i
                        className="fas fa-sun fa-fw text-white"
                        style={{ color: "white" }}
                      ></i>
                      <span className="ms-1 text-white">
                        {" "}
                        {weathers.wind.deg}{" "}
                      </span>
                    </div>
                  </div>
                  <div>
                    <img
                      src={`http://openweathermap.org/img/wn/${weathers.weather[0].icon}@2x.png`}
                      width="100px"
                      title="Weather icon"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default Weather;
