document.addEventListener("DOMContentLoaded", () => {

    // ==========================================================================
    // MODULE 1: GLOBAL BASE UTILITIES (Hamburger, Darkmode, BackToTop)
    // ==========================================================================
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
    }

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
            themeToggle.textContent = "☀️ Light Mode";
        }
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                themeToggle.textContent = "☀️ Light Mode";
            } else {
                localStorage.setItem("theme", "light");
                themeToggle.textContent = "🌙 Dark Mode";
            }
        });
    }

    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (backToTopBtn) {
            backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
        }
    });
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // ==========================================================================
    // MODULE 2: IMAGE CAROUSEL SLIDER ENGINE (Home Page Element Check)
    // ==========================================================================
    const slides = document.querySelectorAll(".slide");
    if (slides.length > 0) {
        const nextBtn = document.getElementById("next-slide");
        const prevBtn = document.getElementById("prev-slide");
        let currentSlide = 0, slideInterval;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove("active"));
            if (index >= slides.length) currentSlide = 0;
            if (index < 0) currentSlide = slides.length - 1;
            slides[currentSlide].classList.add("active");
        }
        function nextSlide() { currentSlide++; showSlide(currentSlide); }
        if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); resetTimer(); });
        if (prevBtn) prevBtn.addEventListener("click", () => { currentSlide--; showSlide(currentSlide); resetTimer(); });
        function startTimer() { slideInterval = setInterval(nextSlide, 3000); }
        function resetTimer() { clearInterval(slideInterval); startTimer(); }
        startTimer();
    }

    // ==========================================================================
    // MODULE 3: MODAL POPUP & CONTACT INLINE REGEX ENGINE
    // ==========================================================================
    const openModalBtn = document.getElementById("open-modal-btn");
    const modalOverlay = document.getElementById("modal-overlay");
    const closeModalBtn = document.getElementById("close-modal-btn");
    if (openModalBtn && modalOverlay && closeModalBtn) {
        openModalBtn.addEventListener("click", () => modalOverlay.classList.add("open"));
        closeModalBtn.addEventListener("click", () => modalOverlay.classList.remove("open"));
        window.addEventListener("click", (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove("open"); });
    }

    const form = document.getElementById("consultation-form");
    if (form) {
        const username = document.getElementById("username");
        const useremail = document.getElementById("useremail");
        const userphone = document.getElementById("userphone");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10}$/;

        function validateField(input, condition, errorElement, msg) {
            if (!input || !errorElement) return false;
            if (condition) {
                errorElement.textContent = ""; input.style.borderColor = "#cbd5e1"; return true;
            } else {
                errorElement.textContent = msg; input.style.borderColor = "#ef4444"; return false;
            }
        }
        if (username) username.addEventListener("input", () => validateField(username, username.value.trim().length >= 3, document.getElementById("name-error"), "Name must be at least 3 characters."));
        if (useremail) useremail.addEventListener("input", () => validateField(useremail, emailRegex.test(useremail.value.trim()), document.getElementById("email-error"), "Enter a valid email address."));
        if (userphone) userphone.addEventListener("input", () => validateField(userphone, phoneRegex.test(userphone.value.trim()), document.getElementById("phone-error"), "Phone number must be exactly 10 digits."));

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const isNameValid = username ? username.value.trim().length >= 3 : true;
            const isEmailValid = useremail ? emailRegex.test(useremail.value.trim()) : true;
            const isPhoneValid = userphone ? phoneRegex.test(userphone.value.trim()) : true;
            if (isNameValid && isEmailValid && isPhoneValid) {
                alert("Information Processed Successfully!"); form.reset();
                if (modalOverlay) modalOverlay.classList.remove("open");
            } else { alert("Please fix errors before submitting."); }
        });
    }

    const counters = document.querySelectorAll(".counter");
    if (counters.length > 0) {
        let animated = false;
        function startCounters() {
            counters.forEach(counter => {
                const target = +counter.getAttribute("data-target");
                const updateCount = () => {
                    const count = +counter.innerText; const speed = target / 50;
                    if (count < target) { counter.innerText = Math.ceil(count + speed); setTimeout(updateCount, 30); }
                    else { counter.innerText = target + "+"; }
                };
                updateCount();
            });
        }
        window.addEventListener("scroll", () => {
            const counterSection = document.getElementById("counter-section");
            if (!counterSection) return;
            if (counterSection.getBoundingClientRect().top < window.innerHeight && !animated) { startCounters(); animated = true; }
        });
    }

    // ==========================================================================
    // MODULE 4: DYNAMIC ENVIRONMENT FETCH ENGINE (Demo/Mock API Pipeline)
    // ==========================================================================
    const cityInput = document.getElementById("city-input");
    const searchBtn = document.getElementById("search-btn");
    const weatherDetails = document.getElementById("weather-details");
    const weatherError = document.getElementById("weather-error");

    // Demo Data Storage (Bina internet/API key ke live chalega)
    const mockWeatherData = {
        "mumbai": {
            name: "Mumbai",
            sys: { country: "IN" },
            main: { temp: 31, humidity: 78 },
            wind: { speed: 14.5 },
            weather: [{ description: "Haze and Humid", icon: "50d" }]
        },
        "delhi": {
            name: "Delhi",
            sys: { country: "IN" },
            main: { temp: 38, humidity: 42 },
            wind: { speed: 18.2 },
            weather: [{ description: "Clear Sky / Hot", icon: "01d" }]
        },
        "london": {
            name: "London",
            sys: { country: "GB" },
            main: { temp: 16, humidity: 65 },
            wind: { speed: 22.0 },
            weather: [{ description: "Light Rain", icon: "09d" }]
        }
    };

    async function fetchWeather(city) {
        if (!city) return;
        
        const cleanCity = city.toLowerCase().trim();
        if (weatherError) weatherError.textContent = "";

        // Dynamic feel dene ke liye chota loader delay (300ms)
        if (weatherDetails) weatherDetails.style.display = "none";
        
        setTimeout(() => {
            if (mockWeatherData[cleanCity]) {
                const data = mockWeatherData[cleanCity];
                displayWeather(data);
                localStorage.setItem("lastSearchedCity", city);
            } else {
                if (weatherDetails) weatherDetails.style.display = "none";
                if (weatherError) weatherError.textContent = "City not found in demo database. Try 'Mumbai' or 'Delhi'.";
            }
        }, 300);
    }

    function displayWeather(data) {
        if (!weatherDetails) return;
        
        const cityNameEl = document.getElementById("city-name");
        const tempEl = document.getElementById("temperature");
        const descEl = document.getElementById("weather-desc");
        const humidityEl = document.getElementById("humidity");
        const windEl = document.getElementById("wind-speed");
        const iconEl = document.getElementById("weather-icon");

        if (cityNameEl) cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
        if (tempEl) tempEl.textContent = `${Math.round(data.main.temp)}°C`;
        if (descEl) descEl.textContent = data.weather[0].description.toUpperCase();
        if (humidityEl) humidityEl.textContent = `${data.main.humidity}%`;
        if (windEl) windEl.textContent = `${data.wind.speed} km/h`;
        if (iconEl) iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        
        weatherDetails.style.display = "block";
    }

    if (searchBtn && cityInput) {
        searchBtn.addEventListener("click", () => fetchWeather(cityInput.value.trim()));
        cityInput.addEventListener("keyup", (e) => { if (e.key === "Enter") fetchWeather(cityInput.value.trim()); });
        
        // Persistent Memory Hook setup
        const savedCity = localStorage.getItem("lastSearchedCity") || "Mumbai";
        cityInput.value = savedCity; 
        fetchWeather(savedCity);
    }

    // ==========================================================================
    // MODULE 5: LOCALSTORAGE PERSISTENT TODO LIST ENGINE
    // ==========================================================================
    const todoForm = document.getElementById("todo-form");
    const todoInput = document.getElementById("todo-input");
    const todoList = document.getElementById("todo-list");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    let currentFilter = "all";

    function saveTodosToStorage() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    function renderTodos() {
        if (!todoList) return;
        todoList.innerHTML = "";

        const filteredTodos = todos.filter(todo => {
            if (currentFilter === "active") return !todo.completed;
            if (currentFilter === "completed") return todo.completed;
            return true;
        });

        filteredTodos.forEach(todo => {
            const li = document.createElement("li");
            li.className = todo.completed ? "completed" : "";
            
            li.innerHTML = `
                <span>${todo.text}</span>
                <div class="todo-actions">
                    <button class="action-btn complete-btn" data-id="${todo.id}">✓</button>
                    <button class="action-btn delete-btn" data-id="${todo.id}">✗</button>
                </div>
            `;
            todoList.appendChild(li);
        });
    }

    // Dynamic Safe Bindings Event Listeners to handle click contexts easily
    if (todoList) {
        todoList.addEventListener("click", (e) => {
            const target = e.target;
            const todoId = parseInt(target.getAttribute("data-id"));
            
            if (!todoId) return;

            if (target.classList.contains("complete-btn")) {
                todos = todos.map(todo => todo.id === todoId ? { ...todo, completed: !todo.completed } : todo);
                saveTodosToStorage(); 
                renderTodos();
            }
            
            if (target.classList.contains("delete-btn")) {
                todos = todos.filter(todo => todo.id !== todoId);
                saveTodosToStorage(); 
                renderTodos();
            }
        });
    }

    if (todoForm && todoInput) {
        todoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = todoInput.value.trim();
            if (!text) return;

            const newTodo = { id: Date.now(), text: text, completed: false };
            todos.push(newTodo);
            saveTodosToStorage(); 
            renderTodos();
            todoInput.value = "";
        });

        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                filterButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                currentFilter = btn.getAttribute("data-filter");
                renderTodos();
            });
        });

        renderTodos();
    }
});