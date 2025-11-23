
document.addEventListener("DOMContentLoaded", () => {

    
    const body = document.body;
    const menuOpenBtn = document.getElementById("menuOpenBtn");
    const menuCloseBtn = document.getElementById("menuCloseBtn");
    const sidebarContainer = document.getElementById("sidebarContainer");
    const loadingSpinner = document.getElementById("loadingSpinner");
    const homeView = document.getElementById("homeView");
    const searchView = document.getElementById("searchView");
    const categoriesView = document.getElementById("categoriesView");
    const areaView = document.getElementById("areaView");
    const ingredientsView = document.getElementById("ingredientsView");
    const contactView = document.getElementById("contactView");
    const detailsView = document.getElementById("detailsView");
    const detailsContent = document.getElementById("detailsContent");
    const mealGrid = document.getElementById("mealGrid");
    const searchGrid = document.getElementById("searchGrid");
    const categoryGrid = document.getElementById("categoryGrid");
    const areaGrid = document.getElementById("areaGrid");
    const ingredientsGrid = document.getElementById("ingredientsGrid");
    const homeLink = document.getElementById("homeLink"); 
    const searchLink = document.getElementById("searchLink");
    const categoriesLink = document.getElementById("categoriesLink");
    const areaLink = document.getElementById("areaLink");
    const ingredientsLink = document.getElementById("ingredientsLink");
    const contactLink = document.getElementById("contactLink");
    const searchByName = document.getElementById("searchByName");
    const searchByLetter = document.getElementById("searchByLetter");
    const API_SEARCH_NAME = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
    const API_SEARCH_LETTER = "https://www.themealdb.com/api/json/v1/1/search.php?f=";
    const API_LOOKUP_ID = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";
    const API_CATEGORIES = "https://www.themealdb.com/api/json/v1/1/categories.php";
    const API_FILTER_BY_CATEGORY = "https://www.themealdb.com/api/json/v1/1/filter.php?c=";
    const API_LIST_AREAS = "https://www.themealdb.com/api/json/v1/1/list.php?a=list";
    const API_FILTER_BY_AREA = "https://www.themealdb.com/api/json/v1/1/filter.php?a=";
    const API_LIST_INGREDIENTS = "https://www.themealdb.com/api/json/v1/1/list.php?i=list";
    const API_FILTER_BY_INGREDIENT = "https://www.themealdb.com/api/json/v1/1/filter.php?i=";
    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactPhone = document.getElementById("contactPhone");
    const contactAge = document.getElementById("contactAge");
    const contactPassword = document.getElementById("contactPassword");
    const contactRepassword = document.getElementById("contactRepassword");
    const submitBtn = document.getElementById("submitBtn");
    const nameAlert = document.getElementById("nameAlert");
    const emailAlert = document.getElementById("emailAlert");
    const phoneAlert = document.getElementById("phoneAlert");
    const ageAlert = document.getElementById("ageAlert");
    const passwordAlert = document.getElementById("passwordAlert");
    const repasswordAlert = document.getElementById("repasswordAlert");


    
    let debounceTimer;
    
   
    
    function toggleLoading(show) {
        loadingSpinner.classList.toggle("show", show);
    }

   
    function showView(viewId) {
        homeView.style.display = "none";
        searchView.style.display = "none";
        categoriesView.style.display = "none";
        areaView.style.display = "none";
        ingredientsView.style.display = "none"; 
        contactView.style.display = "none";
        detailsView.style.display = "none";

        document.getElementById(viewId).style.display = "block";
    }


    function openSidebar() {
        sidebarContainer.classList.add("open");
        body.classList.add("sidebar-open");
    }

    
    function closeSidebar() {
        sidebarContainer.classList.remove("open");
        body.classList.remove("sidebar-open");
    }


    async function fetchAndDisplayMeals(url, gridElement) {
        toggleLoading(true);
        gridElement.innerHTML = ""; 
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            displayMeals(data.meals, gridElement);
        } catch (error) {
            console.error("Error fetching meals:", error);
            gridElement.innerHTML = `<p class="text-danger text-center">Sorry, an error occurred.</p>`;
        } finally {
            toggleLoading(false);
        }
    }

    

    function displayMeals(meals, gridElement) {
        gridElement.innerHTML = ""; 
        if (!meals) {
            gridElement.innerHTML = `<p class="text-center">No meals found.</p>`;
            return;
        }

        meals.forEach(meal => {
            const mealCardHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="meal-card" data-meal-id="${meal.idMeal}">
                        <img 
                            src="${meal.strMealThumb}" 
                            alt="${meal.strMeal}"
                            onerror="this.onerror=null; this.src='https://placehold.co/600x400/222/FFF?text=Meal+Image';"
                        >
                        <div class="meal-overlay">
                            <h3>${meal.strMeal}</h3>
                        </div>
                    </div>
                </div>
            `;
            gridElement.innerHTML += mealCardHTML;
        });
    }

   

    async function fetchAndDisplayCategories() {
        toggleLoading(true);
        categoryGrid.innerHTML = "";
        try {
            const response = await fetch(API_CATEGORIES);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            displayCategories(data.categories);
        } catch (error) {
            console.error("Error fetching categories:", error);
            categoryGrid.innerHTML = `<p class="text-danger text-center">Sorry, categories could not be loaded.</p>`;
        } finally {
            toggleLoading(false);
        }
    }

    
    function displayCategories(categories) {
        categoryGrid.innerHTML = ""; 
        if (!categories) {
            categoryGrid.innerHTML = `<p class="text-center">No categories found.</p>`;
            return;
        }

        categories.forEach(category => {
            const shortDescription = category.strCategoryDescription.split(" ").slice(0, 20).join(" ");

            const categoryCardHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="category-card" data-category-name="${category.strCategory}">
                        <img 
                            src="${category.strCategoryThumb}" 
                            alt="${category.strCategory}"
                            onerror="this.onerror=null; this.src='https://placehold.co/600x400/222/FFF?text=Category+Image';"
                        >
                        <div class="category-overlay">
                            <h3>${category.strCategory}</h3>
                            <p>${shortDescription}...</p>
                        </div>
                    </div>
                </div>
            `;
            categoryGrid.innerHTML += categoryCardHTML;
        });
    }

  
    async function fetchAndDisplayAreas() {
        toggleLoading(true);
        areaGrid.innerHTML = "";
        try {
            const response = await fetch(API_LIST_AREAS);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            displayAreas(data.meals); 
        } catch (error) {
            console.error("Error fetching areas:", error);
            areaGrid.innerHTML = `<p class="text-danger text-center">Sorry, areas could not be loaded.</p>`;
        } finally {
            toggleLoading(false);
        }
    }

   
    function displayAreas(areas) {
        areaGrid.innerHTML = ""; 
        if (!areas) {
            areaGrid.innerHTML = `<p class="text-center">No areas found.</p>`;
            return;
        }

        areas.forEach(area => {
            const areaCardHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="area-card text-center" data-area-name="${area.strArea}">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${area.strArea}</h3>
                    </div>
                </div>
            `;
            areaGrid.innerHTML += areaCardHTML;
        });
    }

    async function fetchAndDisplayIngredients() {
        toggleLoading(true);
        ingredientsGrid.innerHTML = "";
        try {
            const response = await fetch(API_LIST_INGREDIENTS);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            displayIngredients(data.meals.slice(0, 20)); 
        } catch (error) {
            console.error("Error fetching ingredients:", error);
            ingredientsGrid.innerHTML = `<p class="text-danger text-center">Sorry, ingredients could not be loaded.</p>`;
        } finally {
            toggleLoading(false);
        }
    }

    
    function displayIngredients(ingredients) {
        ingredientsGrid.innerHTML = ""; 
        if (!ingredients) {
            ingredientsGrid.innerHTML = `<p class="text-center">No ingredients found.</p>`;
            return;
        }

        ingredients.forEach(ingredient => {
            
            const shortDescription = ingredient.strDescription ? 
                                     ingredient.strDescription.split(" ").slice(0, 20).join(" ") + "..." :
                                     "No description available.";

            const ingredientCardHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="ingredient-card text-center" data-ingredient-name="${ingredient.strIngredient}">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3>${ingredient.strIngredient}</h3>
                        <p>${shortDescription}</p>
                    </div>
                </div>
            `;
            ingredientsGrid.innerHTML += ingredientCardHTML;
        });
    }


    
    async function fetchMealDetails(mealId) {
        toggleLoading(true);
        showView('detailsView');
        detailsContent.innerHTML = "";
        try {
            const response = await fetch(`${API_LOOKUP_ID}${mealId}`);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            displayMealDetails(data.meals[0]);
        } catch (error) {
            console.error("Error fetching meal details:", error);
            detailsContent.innerHTML = `<p class="text-danger text-center">Sorry, details could not be loaded.</p>`;
        } finally {
            toggleLoading(false);
        }
    }

    
    function displayMealDetails(meal) {
       
        let ingredientsHTML = "";
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== "") {
                ingredientsHTML += `<span class="recipe-tag">${measure} ${ingredient}</span>`;
            }
        }

        
        let tagsHTML = "";
        if (meal.strTags) {
            const tags = meal.strTags.split(',');
            tags.forEach(tag => {
                tagsHTML += `<span class="tag-tag">${tag.trim()}</span>`;
            });
        }

       
        const detailsHTML = `
            <div class="row">
                <div class="col-md-4">
                    <img src="${meal.strMealThumb}" class="img-fluid rounded-3 mb-3" alt="${meal.strMeal}">
                    <h2 class="mb-3">${meal.strMeal}</h2>
                </div>
                <div class="col-md-8">
                    <h3>Instructions</h3>
                    <p>${meal.strInstructions.replace(/\r\n/g, '<br>')}</p>
                    
                    <h3 class="mt-4">Area: <span class="fw-normal">${meal.strArea}</span></h3>
                    <h3>Category: <span class="fw-normal">${meal.strCategory}</span></h3>
                    
                    <h3 class="mt-4">Recipes:</h3>
                    <div class="d-flex flex-wrap">
                        ${ingredientsHTML}
                    </div>
                    
                    ${tagsHTML ? `<h3 class="mt-4">Tags:</h3><div class="d-flex flex-wrap">${tagsHTML}</div>` : ''}
                    
                    <div class="mt-4">
                        <a href="${meal.strSource}" target="_blank" class="btn btn-success me-2">Source</a>
                        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Youtube</a>
                    </div>
                </div>
            </div>
        `;
        detailsContent.innerHTML = detailsHTML;
    }

    function handleMealCardClick(event) {
        const card = event.target.closest('.meal-card');
        if (card) {
            const mealId = card.dataset.mealId;
            if (mealId) {
                fetchMealDetails(mealId);
            }
        }
    }

    
    function handleCategoryCardClick(event) {
        const card = event.target.closest('.category-card');
        if (card) {
            const categoryName = card.dataset.categoryName;
            if (categoryName) {
                fetchAndDisplayMeals(`${API_FILTER_BY_CATEGORY}${categoryName}`, mealGrid);
                showView('homeView');
            }
        }
    }

    
    function handleAreaCardClick(event) {
        const card = event.target.closest('.area-card');
        if (card) {
            const areaName = card.dataset.areaName;
            if (areaName) {
                fetchAndDisplayMeals(`${API_FILTER_BY_AREA}${areaName}`, mealGrid);
                showView('homeView');
            }
        }
    }

   
    function handleIngredientCardClick(event) {
        const card = event.target.closest('.ingredient-card');
        if (card) {
            const ingredientName = card.dataset.ingredientName;
            if (ingredientName) {
                fetchAndDisplayMeals(`${API_FILTER_BY_INGREDIENT}${ingredientName}`, mealGrid);
                showView('homeView');
            }
        }
    }

    let isNameValid = false;
    let isEmailValid = false;
    let isPhoneValid = false;
    let isAgeValid = false;
    let isPasswordValid = false;
    let isRepasswordValid = false;

    function validateName() {
        const regex = /^[a-zA-Z\s]+$/; 
        nameAlert.style.display = isNameValid ? "none" : "block";
        return isNameValid;
    }

    function validateEmail() {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isEmailValid = regex.test(contactEmail.value);
        emailAlert.style.display = isEmailValid ? "none" : "block";
        return isEmailValid;
    }

    function validatePhone() {
        const regex = /^\d{10,12}$/; 
        isPhoneValid = regex.test(contactPhone.value);
        phoneAlert.style.display = isPhoneValid ? "none" : "block";
        return isPhoneValid;
    }

    function validateAge() {
        const age = parseInt(contactAge.value);
        isAgeValid = age >= 10 && age <= 99; 
        ageAlert.style.display = isAgeValid ? "none" : "block";
        return isAgeValid;
    }



    function validatePassword() {
        const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; 
        isPasswordValid = regex.test(contactPassword.value);
        passwordAlert.style.display = isPasswordValid ? "none" : "block";
        return isPasswordValid;
    }

    function validateRepassword() {
        isRepasswordValid = contactPassword.value === contactRepassword.value;
        repasswordAlert.style.display = isRepasswordValid ? "none" : "block";
        return isRepasswordValid;
    }

    function checkFormValidity() {
        if (isNameValid && isEmailValid && isPhoneValid && isAgeValid && isPasswordValid && isRepasswordValid) {
            submitBtn.disabled = false;
        } else {
            submitBtn.disabled = true;
        }
    }


   

    
    menuOpenBtn.addEventListener("click", openSidebar);
    menuCloseBtn.addEventListener("click", closeSidebar);
    homeLink.addEventListener("click", (e) => {
        e.preventDefault();
        fetchAndDisplayMeals(API_SEARCH_NAME, mealGrid);
        showView('homeView');
        closeSidebar();
    });

    searchLink.addEventListener("click", (e) => {
        e.preventDefault();
        showView('searchView');
        closeSidebar();
    });

    categoriesLink.addEventListener("click", (e) => {
        e.preventDefault();
        fetchAndDisplayCategories();
        showView('categoriesView');
        closeSidebar();
    });

    areaLink.addEventListener("click", (e) => {
        e.preventDefault();
        fetchAndDisplayAreas();
        showView('areaView');
        closeSidebar();
    });
    
    ingredientsLink.addEventListener("click", (e) => {
        e.preventDefault();
        fetchAndDisplayIngredients();
        showView('ingredientsView');
        closeSidebar();
    });

    contactLink.addEventListener("click", (e) => {
        e.preventDefault();
        showView('contactView');
        closeSidebar();
    });

    
    searchByName.addEventListener("input", (e) => {
        searchByLetter.value = ""; 
        const searchTerm = e.target.value.trim();
        
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            fetchAndDisplayMeals(`${API_SEARCH_NAME}${searchTerm}`, searchGrid);
        }, 300); 
    });

    searchByLetter.addEventListener("input", (e) => {
        searchByName.value = ""; 
        const letter = e.target.value.trim();
        if (letter) {
            fetchAndDisplayMeals(`${API_SEARCH_LETTER}${letter}`, searchGrid);
        } else {
            searchGrid.innerHTML = ""; 
        }
    });


    mealGrid.addEventListener("click", handleMealCardClick);
    searchGrid.addEventListener("click", handleMealCardClick);
    categoryGrid.addEventListener("click", handleCategoryCardClick);
    areaGrid.addEventListener("click", handleAreaCardClick);
    ingredientsGrid.addEventListener("click", handleIngredientCardClick);

    contactName.addEventListener("input", () => {
        validateName();
        checkFormValidity();
    });
    contactEmail.addEventListener("input", () => {
        validateEmail();
        checkFormValidity();
    });
    contactPhone.addEventListener("input", () => {
        validatePhone();
        checkFormValidity();
    });
    contactAge.addEventListener("input", () => {
        validateAge();
        checkFormValidity();
    });
    contactPassword.addEventListener("input", () => {
        validatePassword();
        validateRepassword(); 
        checkFormValidity();
    });
    contactRepassword.addEventListener("input", () => {
        validateRepassword();
        checkFormValidity();
    });
    
    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Form Submitted! (Not really)");
    });


   
    showView('homeView');
    fetchAndDisplayMeals(`${API_SEARCH_NAME}`, mealGrid); 
});