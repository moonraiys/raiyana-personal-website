
/* ==========================================
   RAIYANA | ACCESSIBILITY FUNCTIONS
========================================== */

const ACCESSIBILITY_KEY = "raiyanaAccessibilitySettings";

const toggleButton = document.getElementById("accessibility-toggle");
const accessibilityMenu = document.getElementById("accessibility-menu");

const increaseTextButton = document.getElementById("text-increase");
const decreaseTextButton = document.getElementById("text-decrease");
const contrastToggle = document.getElementById("contrast-toggle");
const underlineToggle = document.getElementById("underline-toggle");
const resetButton = document.getElementById("accessibility-reset");


/* ==========================================
   DEFAULT SETTINGS
========================================== */

const defaultSettings = {
    highContrast: false,
    underlineLinks: false,
    textLevel: 0
};

function loadSettings() {
    try {
        const saved = localStorage.getItem(ACCESSIBILITY_KEY);

if (saved) {
    const savedSettings = JSON.parse(saved);

    return {
        ...defaultSettings,
        ...savedSettings,
        textLevel: Number(savedSettings.textLevel) || 0
    };
}
    } catch (error) {
        console.warn("Could not load accessibility settings.");
    }

    return { ...defaultSettings };
}

let settings = loadSettings();


/* ==========================================
   SAVE SETTINGS
========================================== */

function saveSettings() {
    try {
        localStorage.setItem(
            ACCESSIBILITY_KEY,
            JSON.stringify(settings)
        );
    } catch (error) {
        console.warn("Could not save accessibility settings.");
    }
}
/* ==========================================
   APPLY ACCESSIBILITY SETTINGS
========================================== */

function applySettings() {

    const root = document.documentElement;

    root.classList.toggle(
        "a11y-high-contrast",
        settings.highContrast
    );

    root.classList.toggle(
        "a11y-underline-links",
        settings.underlineLinks
    );

    root.classList.toggle(
        "a11y-text-level-minus-1",
        settings.textLevel === -1
    );

    root.classList.toggle(
        "a11y-text-level-1",
        settings.textLevel === 1
    );

    root.classList.toggle(
        "a11y-text-level-2",
        settings.textLevel === 2
    );

    if (contrastToggle) {
        contrastToggle.setAttribute(
            "aria-pressed",
            String(settings.highContrast)
        );
    }

    if (underlineToggle) {
        underlineToggle.setAttribute(
            "aria-pressed",
            String(settings.underlineLinks)
        );
    }
}
/* ==========================================
   OPEN / CLOSE ACCESSIBILITY MENU
========================================== */

if (toggleButton && accessibilityMenu) {

    toggleButton.addEventListener("click", function () {

        const isOpening = accessibilityMenu.hidden;

        accessibilityMenu.hidden = !isOpening;

        toggleButton.setAttribute(
            "aria-expanded",
            String(isOpening)
        );

    });

}


/* ==========================================
   INCREASE TEXT SIZE
========================================== */

if (increaseTextButton) {

    increaseTextButton.addEventListener("click", function () {

        settings.textLevel = Math.min(
            2,
            settings.textLevel + 1
        );

        applySettings();
        saveSettings();

    });

}


/* ==========================================
   DECREASE TEXT SIZE
========================================== */

if (decreaseTextButton) {

    decreaseTextButton.addEventListener("click", function () {

        settings.textLevel = Math.max(
            -1,
            settings.textLevel - 1
        );

        applySettings();
        saveSettings();

    });

}

/* ==========================================
   HIGH CONTRAST
========================================== */

if (contrastToggle) {

    contrastToggle.addEventListener("click", function () {

        settings.highContrast = !settings.highContrast;

        applySettings();
        saveSettings();

    });

}


/* ==========================================
   UNDERLINE LINKS
========================================== */

if (underlineToggle) {

    underlineToggle.addEventListener("click", function () {

        settings.underlineLinks = !settings.underlineLinks;

        applySettings();
        saveSettings();

    });

}


/* ==========================================
   RESET ACCESSIBILITY SETTINGS
========================================== */

if (resetButton) {

    resetButton.addEventListener("click", function () {

        settings = { ...defaultSettings };

        applySettings();
        saveSettings();

        if (accessibilityMenu) {
            accessibilityMenu.hidden = true;
        }

        if (toggleButton) {
            toggleButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

    });

}


/* ==========================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================== */

document.addEventListener("click", function (event) {

    if (
        accessibilityMenu &&
        toggleButton &&
        !accessibilityMenu.contains(event.target) &&
        !toggleButton.contains(event.target)
    ) {

        accessibilityMenu.hidden = true;

        toggleButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* ==========================================
   CLOSE MENU WITH ESCAPE
========================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && accessibilityMenu) {

        accessibilityMenu.hidden = true;

        if (toggleButton) {
            toggleButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

    }

});


/* ==========================================
   APPLY SETTINGS ON PAGE LOAD
========================================== */

applySettings();
