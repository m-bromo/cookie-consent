const cookieContainer = document.querySelector(".cookie-container")
const closeButton = document.querySelector(".close-button")
const consentButton = document.querySelector(".consent-button")
const hasConsent = localStorage.getItem("cookieConsent") === "true"

if (!hasConsent) {
    cookieContainer.classList.add("show")
}

function closeCookieContainer() {
    cookieContainer.classList.remove("show")
}

function consentCookie() {
    localStorage.setItem("cookieConsent", "true")
    closeCookieContainer()
}

closeButton.addEventListener("click", closeCookieContainer)
consentButton.addEventListener("click", consentCookie)