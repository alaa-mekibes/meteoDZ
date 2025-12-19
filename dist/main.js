class SettingsHandling {

    constructor() {
        this.unitsBtn = document.querySelector("#units-btn");
        this.unitsList = document.querySelector("#units-list");
        this.hourlyBtn = document.querySelector("#hourly-btn");
        this.currentDayBtn = document.querySelector("#hourly-current-day");
        this.hourlyList = document.querySelector("#hourly-list");
        this.searchInput = document.querySelector("#search-input");
        this.searchList = document.querySelector("#search-list");
        this.searchBtn = document.querySelector("#search-btn");
        this.switcherBtn = document.querySelector("#switch-btn");
        this.searchLoading = document.querySelector("#search-loading");

        this.mode = "metric";
        this.city = "";

        this.windUnit = document.querySelector("#wind-unit");
        this.precUnit = document.querySelector("#prec-unit");

        this.weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

        this.btnsInit();
        this.fetchCitiesNames();
        this.initSwitchMode();
        this.switchHandling();
        this.reloadPage();
    }

    // All btns

    dropDownHandling(btn, dropDown) {
        btn.addEventListener("click", (e) => {
            dropDown.classList.toggle("hidden");
        })

        document.addEventListener("click", (e) => {
            if (!dropDown.contains(e.target) && e.target !== btn) {
                if (!dropDown.classList.contains("hidden")) dropDown.classList.add("hidden");
            }
        })
    }

    btnsInit() {
        this.dropDownHandling(this.unitsBtn, this.unitsList);
        this.dropDownHandling(this.hourlyBtn, this.hourlyList);
        this.dropDownHandling(this.searchInput, this.searchList);
    }

    // Units switcher

    initSwitchMode() {
        const ul = Array.from(this.unitsList.children).filter((el) => el.localName === "ul");
        this.switcherBtn.textContent = `Switch to ${(this.mode === "metric") ? "Imperial" : "Metric"}`;

        ul.forEach(el => {
            let children = Array.from(el.children);


            children.forEach((li) => {
                if (li.lastElementChild && li.lastElementChild.tagName === "IMG") {
                    li.lastElementChild.remove();
                    li.classList.remove("bg-box-hover");
                }
            })

            const selectedChild = (this.mode === "metric") ? children[0] : children[1];

            const img = document.createElement("img");
            img.src = "./dist/assets/images/icon-checkmark.svg";
            img.setAttribute("aria-hidden", "true");
            img.className = "pointer-events-none select-none";

            selectedChild.appendChild(img);
            selectedChild.classList.add("bg-box-hover");
        });
    }

    changeUnitsInPage() {
        (this.mode === "metric") ? this.windUnit.textContent = " km/h" : this.windUnit.textContent = " mph";
        (this.mode === "metric") ? this.precUnit.textContent = " mm" : this.precUnit.textContent = " in";
    }

    switchHandling() {
        this.switcherBtn.addEventListener("click", () => {
            (this.mode === "metric") ? this.mode = "imperial" : this.mode = "metric";
            this.initSwitchMode();
            this.changeUnitsInPage();
            if (!document.querySelector("#error-not-found")) this.WeatherHandlingAll();
        })
    }

    // Search box

    generateSearchItems(cities) {
        for (let cityName = 0; cityName < 58; cityName++) {
            const li = document.createElement("li");
            const button = document.createElement("button");
            const city = document.createTextNode(cities[cityName]);

            button.className = "w-full p-2 text-base font-semibold text-left capitalize transition-colors rounded-lg cursor-pointer text-body hover:bg-box-hover";

            button.appendChild(city);
            li.appendChild(button);
            this.searchList.appendChild(li);
        }

        this.searchFilter();
        this.searchBtnEnter();
    }

    fetchCitiesNames() {
        return fetch("./dist/assets/json/willayas.json")
            .then(rep => rep.json())
            .then(cities => this.generateSearchItems(cities.willayas))
            .catch(error => { console.error(`error in ${this.fetchCitiesNames.name}: ${error}`); throw error; }); // re-throw to ejected the promise
    }


    searchFilter() {
        this.searchInput.addEventListener("input", () => {
            const searchedValue = this.searchInput.value.trim().toUpperCase();
            const li = this.searchList.children;

            for (let child = 0; child < li.length; child++) {
                if (li[child].textContent.trim().toUpperCase().indexOf(searchedValue) > -1)
                    li[child].classList.remove("hidden");
                else
                    li[child].classList.add("hidden");
            }

        })
    }

    searchInit(inputValue) {
        this.searchInput.value = inputValue;
        location.hash = inputValue;
        this.searchList.classList.add("hidden");
    }

    searchBtnEnter() {
        this.searchBtn.addEventListener("click", () => { const value = this.searchInput.value.trim().toLowerCase(); if (value === "" || value === location.hash.substring(1)) return; this.gettingGeo(value); this.searchInit(value) });
        this.searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); this.searchInput.focus(); const value = this.searchInput.value.trim().toLowerCase(); if (value === "" || value === location.hash.substring(1)) return; this.gettingGeo(value); this.searchInit(value) } });

        const li = Array.from(this.searchList.children);
        li.forEach(element => {
            element.addEventListener("click", () => { const value = element.textContent.toLowerCase(); if (value === location.hash.substring(1).replaceAll("%20", " ")) return; this.gettingGeo(value); this.searchInit(value) });
        });
    }

    // days handling

    daysGenerator() {
        const currentTime = new Date();
        const currentWeakDayIndex = (currentTime.getDay() + 6) % 7;

        this.hourlyList.innerHTML = "";
        this.currentDayBtn.innerText = this.weekdays[currentWeakDayIndex];
        this.hourlyBtn.setAttribute("day-number", 0);

        for (let i = currentWeakDayIndex; i < this.weekdays.length; i++) {
            const li = document.createElement("li");
            const button = document.createElement("button");

            button.className = "w-full p-2 text-base font-semibold text-left capitalize transition-colors rounded-lg cursor-pointer text-body hover:bg-box-hover";
            button.innerText = this.weekdays[i];

            li.appendChild(button);
            this.hourlyList.appendChild(li);
        }

        this.daysEvent();
    }

    daysEvent() {
        const weakDaysDOM = Array.from(this.hourlyList.children);
        const currentDaysArray = [];

        for (let i = 0; i < weakDaysDOM.length; i++) {
            currentDaysArray.push(weakDaysDOM[i].outerText);
        }
        weakDaysDOM.forEach((child) => {
            child.addEventListener("click", (e) => {
                this.currentDayBtn.innerText = e.target.textContent;
                this.hourlyBtn.setAttribute("day-number", currentDaysArray.indexOf(e.target.textContent));
                this.hourlyList.classList.add("hidden");
                this.gettingHourlyWeather();
            })
        })
    }

    // reload page
    reloadPage() {
        window.addEventListener("load", () => {
            if (location.hash) location.hash = '';
        })
    }
}

class WeatherHandling extends SettingsHandling {
    constructor() {
        super();
        this.header = document.querySelector("header");
        this.menu = document.querySelector("main");
        this.sectionInfo = document.querySelector("#section-info");
        this.dailyWeather = document.querySelector("#daily-weather");
        this.hourlyWeather = document.querySelector("#hourly-weather");
        this.geo = { latitude: -1, longitude: -1 };

        this.cityName = document.querySelector("#city-name");
        this.fullDate = document.querySelector("#full-date");
        this.currentWeatherIcon = document.querySelector("#current-weather-icon");
        this.currentWeatherBigTemp = document.querySelector("#current-weather-bg-temp");
        this.currentWeatherTemp = document.querySelector("#current-weather-temp");
        this.currentWeatherHum = document.querySelector("#current-weather-hum");
        this.currentWeatherWind = document.querySelector("#current-weather-wind");
        this.currentWeatherPrec = document.querySelector("#current-weather-prec");

    }

    // Get city ord

    gettingGeo(city) {
        this.city = city;
        return fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city},Algeria&count=1`)
            .then(response => response.json())
            .then(data => data.results[0])
            .then(res => {
                const { latitude, longitude } = res;
                this.geo = { latitude, longitude };
                this.WeatherHandlingAll();
            })
            .catch(error => { console.error(`error in ${this.gettingGeo.name}: ${error}`); this.noCityFound(); return; })
    }

    // wether code

    getWeatherCategory(code) {
        if (code === 0 || code === 1) return 'sunny';
        if (code === 2) return 'partly-cloudy';
        if (code === 3) return 'overcast';
        if (code === 45 || code === 48) return 'fog';
        if ([51, 53, 55, 56, 57].includes(code)) return 'drizzle';
        if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
        if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
        if ([95, 96, 99].includes(code)) return 'storm';

        return 'unknown';
    }

    // loading page remover
    loadingHandling() {
        const currentWeatherBigInfo = document.querySelector("#current-weather-big-info");
        const currentWeatherSmallInfo = document.querySelector("#current-weather-small-info");
        const currentWeatherBgPic = document.querySelector("#current-weather-bg-pic");
        const currentWeatherBgText = document.querySelector("#current-weather-bg-text");
        const currentLoading = document.querySelector("#current-loading");

        currentWeatherBigInfo.classList.remove("bg-box");
        currentWeatherSmallInfo.classList.remove("animate-pulse");
        currentWeatherBgPic.classList.remove("hidden");
        currentWeatherBgText.classList.remove("hidden");
        currentLoading.classList.add("hidden");

        this.windUnit.classList.remove("hidden");
        this.precUnit.classList.remove("hidden");

        this.searchLoading.classList.add("hidden");
    }

    // All  weather handling

    WeatherHandlingAll() {
        if (this.city === "") return;
        this.sectionInfo.classList.remove("hidden");
        this.searchLoading.classList.remove("hidden");
        if (document.querySelector("#error-not-found")) document.querySelector("#error-not-found").remove();
        this.daysGenerator();
        this.gettingCurrentWeather();
        this.gettingDailyWeather();
        this.gettingHourlyWeather();
    }

    // Get Current Weather

    handlingCurrentWeather(data) {
        const time = new Date(data.current.time);
        const weatherStatus = this.getWeatherCategory(data.current.weather_code);

        this.cityName.textContent = this.city + ", Algeria";
        this.fullDate.textContent = time.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
        });
        this.currentWeatherIcon.src = `./dist/assets/images/icon-${weatherStatus}.webp`;
        this.currentWeatherBigTemp.textContent = data.current.temperature_2m + "°";
        this.currentWeatherTemp.textContent = data.current.temperature_2m + "°";
        this.currentWeatherHum.textContent = data.current.relative_humidity_2m + "%";
        this.currentWeatherWind.textContent = data.current.wind_speed_10m;
        this.currentWeatherPrec.textContent = data.current.precipitation;
    }

    gettingCurrentWeather() {
        const url = (this.mode === "metric") ? (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`) : (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`);
        return fetch(url)
            .then(resp => { if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${resp.statusText}`); return resp.json() })
            .then(data => this.handlingCurrentWeather(data))
            .catch(error => { console.error(`error in ${this.gettingCurrentWeather.name}: ${error}`); this.weatherErrorHandling(); });
    }

    // Get Daily Weather

    handlingDailyWeather(data) {
        this.dailyWeather.innerHTML = "";

        for (let i in data.daily.time) {
            const time = new Date(data.daily.time[i]);
            const weatherStatus = this.getWeatherCategory(data.daily.weather_code[i]);

            const div = document.createElement("div");
            const day = document.createElement("h3");
            const img = document.createElement("img");
            const tempContainer = document.createElement("div");
            const minTemp = document.createElement("p");
            const maxTemp = document.createElement("p");

            div.className = "p-4 border-2 rounded-2xl border-secondary bg-box md:w-full";
            day.className = "text-lg font-medium text-center capitalize text-body";
            img.className = "mx-auto my-5 pointer-events-none; select-none";
            tempContainer.className = "flex items-center justify-between gap-x-2";
            maxTemp.className = "text-md text-body";
            minTemp.className = "text-md text-muted";

            img.src = `./dist/assets/images/icon-${weatherStatus}.webp`;
            img.alt = `weather is ${weatherStatus}`;

            day.innerText = time.toLocaleDateString("en-US", { weekday: "short" });
            maxTemp.innerText = data.daily.temperature_2m_max[i] + "°";
            minTemp.innerText = data.daily.temperature_2m_min[i] + "°";

            tempContainer.append(maxTemp, minTemp);
            div.append(day, img, tempContainer);

            this.dailyWeather.appendChild(div);
        }
    }

    gettingDailyWeather() {
        const url = (this.mode === "metric") ? (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`) : (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`);
        return fetch(url)
            .then(resp => { if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${resp.statusText}`); return resp.json() })
            .then(data => this.handlingDailyWeather(data))
            .catch(error => { console.error(`error in ${this.gettingDailyWeather.name}: ${error}`); this.weatherErrorHandling(); });
    }

    // Get hourly Weather

    handlingHourlyWeather(data) {
        this.loadingHandling();
        this.hourlyWeather.innerHTML = "";
        const currentTime = new Date();
        const currentHour = currentTime.getHours();

        const hourlyDayChosen = parseInt(this.hourlyBtn.getAttribute("day-number"));
        const start = 24 * hourlyDayChosen;
        const end = start + 23;

        const loopStart = (hourlyDayChosen === 0) ? start + currentHour : start;

        for (let i = loopStart; i < end + 1; i++) {
            const time = new Date(data.hourly.time[i]);
            const weatherStatus = this.getWeatherCategory(data.hourly.weather_code[i]);

            const div = document.createElement("div");
            const timeWeatherContainer = document.createElement("div");
            const img = document.createElement("img");
            const hour = document.createElement("time");
            const temp = document.createElement("p");
            const degree = document.createElement("span");

            div.className = "flex items-center justify-between px-3 py-1 border-2 rounded-lg border-secondary bg-box-hover";
            timeWeatherContainer.className = "flex items-center gap-x-3";
            img.className = "pointer-events-none; select-none";
            hour.className = "text-lg font-semibold text-body";
            temp.className = "text-lg font-medium text-muted";

            img.src = `./dist/assets/images/icon-${weatherStatus}.webp`;
            img.alt = `weather is ${weatherStatus}`;
            img.width = "50";

            hour.innerText = time.toLocaleTimeString('en-US', { hour: "numeric", hour12: true });
            temp.innerText = data.hourly.temperature_2m[i];
            degree.innerText = "°";

            temp.appendChild(degree);
            timeWeatherContainer.append(img, hour);
            div.append(timeWeatherContainer, temp);

            this.hourlyWeather.appendChild(div);
        }
    }

    gettingHourlyWeather() {
        if (this.city === "") return;
        const url = (this.mode === "metric") ? (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&hourly=temperature_2m,weather_code&timezone=auto`) : (`https://api.open-meteo.com/v1/forecast?latitude=${this.geo.latitude}&longitude=${this.geo.longitude}&hourly=temperature_2m,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`);
        return fetch(url)
            .then(resp => { if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${resp.statusText}`); return resp.json() })
            .then(data => this.handlingHourlyWeather(data))
            .catch(error => { console.error(`error in ${this.gettingDailyWeather.name}: ${error}`); this.weatherErrorHandling(); });
    }

    // Handling Errors

    weatherErrorHandling() {
        this.menu.classList.add("hidden");

        const div = document.createElement("div");
        const errorImg = document.createElement("img");
        const resetImg = document.createElement("img");
        const title = document.createElement("h2");
        const text = document.createElement("p");
        const button = document.createElement("button");
        const btnText = document.createTextNode("Retry");

        div.className = "container flex flex-col p-6 mx-auto text-center text-body gap-y-5";
        errorImg.className = "mx-auto pointer-events-none select-none";
        title.className = "text-6xl font-bold font-bricolage text-primary";
        text.className = "max-w-lg mx-auto text-lg font-medium";
        resetImg.className = "pointer-events-none select-none text-body";
        button.className = "flex items-center justify-between px-3 py-2 mx-auto capitalize rounded-lg cursor-pointer gap-x-2 bg-box text-primary";
        button.id = "retry-btn";

        errorImg.src = "./dist/assets/images/icon-error.svg";
        errorImg.setAttribute("aria-hidden", "true");
        errorImg.width = "50"
        resetImg.src = "./dist/assets/images/icon-reset.svg";
        resetImg.setAttribute("aria-hidden", "true");

        title.innerText = "Something went wrong";
        text.innerText = "We couldn't connect to the server (API error). Please try again in a few moments.";
        button.append(resetImg, btnText);

        div.append(errorImg, title, text, button);


        document.body.append(div);

        const retryBtn = document.querySelector("#retry-btn");
        if (retryBtn) retryBtn.addEventListener("click", () => { location.hash = ""; location.reload(); });

    }

    noCityFound() {
        this.sectionInfo.classList.add("hidden");
        const p = document.createElement("p");
        const error = document.createTextNode("No search result found!");

        p.className = "mt-3 text-2xl font-semibold text-center text-body";
        p.id = "error-not-found";

        if (document.querySelector("#error-not-found")) document.querySelector("#error-not-found").remove();
        p.appendChild(error);

        document.body.appendChild(p);
    }
}

new WeatherHandling();